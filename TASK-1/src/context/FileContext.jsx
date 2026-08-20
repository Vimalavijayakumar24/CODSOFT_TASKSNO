import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const FileContext = createContext(null);

const FILES_KEY = "cloudvault-files";
const TRASH_KEY = "cloudvault-trash";
const PROFILE_KEY = "cloudvault-profile";

const defaultFiles = [];

function getStored(key, fallback = []) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function FileProvider({ children }) {
  const [files, setFiles] = useState(() => getStored(FILES_KEY, defaultFiles));

  const [trash, setTrash] = useState(() => getStored(TRASH_KEY, []));

  const [profile, setProfile] = useState(() =>
    getStored(PROFILE_KEY, {
      name: "Alex Morgan",
      email: "alex@example.com",
    }),
  );

  useEffect(() => {
    localStorage.setItem(FILES_KEY, JSON.stringify(files));
  }, [files]);

  useEffect(() => {
    localStorage.setItem(TRASH_KEY, JSON.stringify(trash));
  }, [trash]);

  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  const addFiles = (incomingFiles) => {
    const fileArray = Array.from(incomingFiles || []);

    const newFiles = fileArray.map((file) => ({
      id: crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
      name: file.name,
      type: getFileType(file),
      size: formatFileSize(file.size),
      modified: "Just now",
      iconType: getIconType(file),
      realFile: file,
      isStarred: false,
      createdAt: new Date().toISOString(),
    }));

    setFiles((current) => [...newFiles, ...current]);

    return newFiles;
  };

  const removeFromFiles = (id) => {
    setFiles((current) => current.filter((file) => file.id !== id));
  };

  const moveToTrash = (id) => {
    setFiles((current) => {
      const file = current.find((item) => item.id === id);

      if (!file) return current;

      setTrash((currentTrash) => [
        {
          ...file,
          deletedAt: new Date().toISOString(),
        },
        ...currentTrash,
      ]);

      return current.filter((item) => item.id !== id);
    });
  };

  const restoreFile = (id) => {
    setTrash((currentTrash) => {
      const file = currentTrash.find((item) => item.id === id);

      if (!file) return currentTrash;

      const restoredFile = {
        ...file,
        modified: "Restored",
      };

      delete restoredFile.deletedAt;

      setFiles((currentFiles) => [restoredFile, ...currentFiles]);

      return currentTrash.filter((item) => item.id !== id);
    });
  };

  const permanentlyDelete = (id) => {
    setTrash((current) => current.filter((file) => file.id !== id));
  };

  const emptyTrash = () => {
    setTrash([]);
  };

  const toggleStar = (id) => {
    setFiles((current) =>
      current.map((file) =>
        file.id === id
          ? {
              ...file,
              isStarred: !file.isStarred,
            }
          : file,
      ),
    );
  };

  const downloadFile = (file) => {
    if (!file?.realFile) {
      alert(
        "This sample file does not contain an actual uploaded file. Upload the file from your computer first.",
      );
      return;
    }

    const url = URL.createObjectURL(file.realFile);

    const link = document.createElement("a");

    link.href = url;
    link.download = file.name;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  };

  const openFile = (file) => {
    if (!file?.realFile) {
      alert(
        "This sample file cannot be previewed. Upload the actual file from your computer first.",
      );
      return;
    }

    const url = URL.createObjectURL(file.realFile);

    window.open(url, "_blank");

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 60000);
  };

  const updateProfile = (newProfile) => {
    setProfile({
      name: newProfile.name,
      email: newProfile.email,
    });
  };

  const value = useMemo(
    () => ({
      files,
      trash,
      profile,

      addFiles,
      removeFromFiles,
      moveToTrash,
      restoreFile,
      permanentlyDelete,
      emptyTrash,
      toggleStar,
      downloadFile,
      openFile,
      updateProfile,
    }),
    [files, trash, profile],
  );

  return <FileContext.Provider value={value}>{children}</FileContext.Provider>;
}

export function useFiles() {
  const context = useContext(FileContext);

  if (!context) {
    throw new Error("useFiles must be used inside FileProvider");
  }

  return context;
}

function getFileType(file) {
  const type = file.type || "";

  if (type.includes("pdf")) return "PDF Document";
  if (type.startsWith("image/")) return "Image";
  if (type.includes("spreadsheet") || type.includes("excel")) {
    return "Spreadsheet";
  }
  if (type.includes("word") || type.includes("document")) {
    return "Document";
  }
  if (type.startsWith("video/")) return "Video";
  if (type.startsWith("audio/")) return "Audio";

  return "File";
}

function getIconType(file) {
  const type = file.type || "";

  if (type.includes("pdf")) return "pdf";
  if (type.startsWith("image/")) return "image";
  if (type.includes("spreadsheet") || type.includes("excel")) {
    return "sheet";
  }

  return "file";
}

function formatFileSize(bytes) {
  if (!bytes) return "0 KB";

  const units = ["Bytes", "KB", "MB", "GB"];
  const index = Math.floor(Math.log(bytes) / Math.log(1024));

  return `${(bytes / Math.pow(1024, index)).toFixed(
    index === 0 ? 0 : 1,
  )} ${units[index]}`;
}
