import React, { useRef, useState } from "react";
import {
  Upload,
  X,
  FileText,
  Image as ImageIcon,
  FileSpreadsheet,
  File,
  MoreVertical,
  Download,
  Star,
  Trash2,
  Search,
  FolderOpen,
} from "lucide-react";

function MyFiles() {
  const fileInputRef = useRef(null);

  const [showUpload, setShowUpload] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [search, setSearch] = useState("");

  const [files, setFiles] = useState([
    {
      id: 1,
      name: "Project_Report.pdf",
      type: "PDF Document",
      size: "2.4 MB",
      modified: "Today",
      starred: true,
    },
    {
      id: 2,
      name: "CloudVault_Dashboard.png",
      type: "Image",
      size: "1.8 MB",
      modified: "Yesterday",
      starred: false,
    },
    {
      id: 3,
      name: "Project_Data.xlsx",
      type: "Spreadsheet",
      size: "856 KB",
      modified: "Aug 14",
      starred: false,
    },
  ]);

  const [menuId, setMenuId] = useState(null);

  // --------------------------------------------------
  // OPEN FILE BROWSER
  // --------------------------------------------------

  const openFileBrowser = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // --------------------------------------------------
  // FILE SELECTION
  // --------------------------------------------------

  const handleFileSelect = (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    if (selectedFiles.length > 0) {
      addFiles(selectedFiles);
    }

    // Allows selecting the same file again
    event.target.value = "";
  };

  // --------------------------------------------------
  // ADD FILES
  // --------------------------------------------------

  const addFiles = (selectedFiles) => {
    const newFiles = selectedFiles.map((file, index) => ({
      id: Date.now() + index,
      name: file.name,
      type: getFileType(file.name),
      size: formatFileSize(file.size),
      modified: "Just now",
      starred: false,
      originalFile: file,
    }));

    setFiles((previous) => [...newFiles, ...previous]);

    setShowUpload(false);

    alert(
      `${newFiles.length} file${
        newFiles.length > 1 ? "s" : ""
      } added successfully!`,
    );
  };

  // --------------------------------------------------
  // DRAG & DROP
  // --------------------------------------------------

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();

    setDragActive(false);

    const droppedFiles = Array.from(event.dataTransfer.files || []);

    if (droppedFiles.length > 0) {
      addFiles(droppedFiles);
    }
  };

  // --------------------------------------------------
  // DOWNLOAD
  // --------------------------------------------------

  const downloadFile = (file) => {
    if (!file.originalFile) {
      alert(`Download started for ${file.name}`);
      return;
    }

    const url = URL.createObjectURL(file.originalFile);

    const link = document.createElement("a");
    link.href = url;
    link.download = file.name;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // --------------------------------------------------
  // STAR
  // --------------------------------------------------

  const toggleStar = (id) => {
    setFiles((previous) =>
      previous.map((file) =>
        file.id === id ? { ...file, starred: !file.starred } : file,
      ),
    );

    setMenuId(null);
  };

  // --------------------------------------------------
  // TRASH
  // --------------------------------------------------

  const moveToTrash = (id) => {
    const file = files.find((item) => item.id === id);

    if (!file) return;

    setFiles((previous) => previous.filter((item) => item.id !== id));

    setMenuId(null);

    alert(`${file.name} moved to Trash`);
  };

  // --------------------------------------------------
  // OPEN FILE
  // --------------------------------------------------

  const openFile = (file) => {
    if (file.originalFile) {
      const url = URL.createObjectURL(file.originalFile);

      window.open(url, "_blank");

      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 60000);
    } else {
      alert(`Opening ${file.name}`);
    }

    setMenuId(null);
  };

  // --------------------------------------------------
  // SEARCH
  // --------------------------------------------------

  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(search.toLowerCase()),
  );

  // --------------------------------------------------
  // HELPERS
  // --------------------------------------------------

  function getFileType(name) {
    const extension = name.split(".").pop()?.toLowerCase();

    if (extension === "pdf") return "PDF Document";

    if (["png", "jpg", "jpeg", "gif", "webp"].includes(extension)) {
      return "Image";
    }

    if (["xlsx", "xls", "csv"].includes(extension)) {
      return "Spreadsheet";
    }

    if (["doc", "docx"].includes(extension)) {
      return "Document";
    }

    if (["mp4", "mov", "avi", "mkv"].includes(extension)) {
      return "Video";
    }

    return "File";
  }

  function formatFileSize(bytes) {
    if (bytes === 0) return "0 Bytes";

    const units = ["Bytes", "KB", "MB", "GB"];
    const index = Math.floor(Math.log(bytes) / Math.log(1024));

    return `${(bytes / Math.pow(1024, index)).toFixed(
      index === 0 ? 0 : 1,
    )} ${units[index]}`;
  }

  function getIcon(type) {
    if (type === "Image") return <ImageIcon size={20} />;

    if (type === "Spreadsheet") return <FileSpreadsheet size={20} />;

    if (type === "PDF Document") return <FileText size={20} />;

    return <File size={20} />;
  }

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="my-files-page">
      {/* HEADER */}
      <div className="files-header">
        <div>
          <div className="eyebrow">FILE MANAGEMENT</div>

          <h1>My Files</h1>

          <p>Manage, organize and access your cloud files.</p>
        </div>

        <button
          className="upload-main-button"
          onClick={() => setShowUpload(true)}
          type="button"
        >
          <Upload size={18} />
          Upload Files
        </button>
      </div>

      {/* STATS */}
      <div className="file-stats">
        <div className="stat-card">
          <FolderOpen />
          <div>
            <span>Total Files</span>
            <strong>{files.length}</strong>
            <small>Stored files</small>
          </div>
        </div>

        <div className="stat-card">
          <Star />
          <div>
            <span>Starred</span>
            <strong>{files.filter((file) => file.starred).length}</strong>
            <small>Important files</small>
          </div>
        </div>

        <div className="stat-card">
          <Upload />
          <div>
            <span>Storage</span>
            <strong>6.8 GB</strong>
            <small>of 10 GB used</small>
          </div>
        </div>
      </div>

      {/* FILE AREA */}
      <div className="files-container">
        <div className="files-title-row">
          <div>
            <h2>All Files</h2>
            <span>{filteredFiles.length} files shown</span>
          </div>
        </div>

        {/* SEARCH */}
        <div className="search-box">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search files..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {/* TABLE HEADER */}
        <div className="file-table-header">
          <span>NAME</span>
          <span>TYPE</span>
          <span>SIZE</span>
          <span>MODIFIED</span>
          <span>ACTIONS</span>
        </div>

        {/* FILES */}
        {filteredFiles.length === 0 ? (
          <div className="empty-files">No files found.</div>
        ) : (
          filteredFiles.map((file) => (
            <div className="file-row" key={file.id}>
              <div className="file-name">
                <div className="file-icon">{getIcon(file.type)}</div>

                <div>
                  <strong>{file.name}</strong>
                  <small>{file.type}</small>
                </div>
              </div>

              <span>{file.type}</span>

              <span>{file.size}</span>

              <span>{file.modified}</span>

              <div className="file-actions">
                <button
                  type="button"
                  onClick={() => openFile(file)}
                  title="Open"
                >
                  <FolderOpen size={17} />
                </button>

                <button
                  type="button"
                  onClick={() => downloadFile(file)}
                  title="Download"
                >
                  <Download size={17} />
                </button>

                <button
                  type="button"
                  onClick={() => setMenuId(menuId === file.id ? null : file.id)}
                  title="More actions"
                >
                  <MoreVertical size={18} />
                </button>

                {menuId === file.id && (
                  <div className="file-menu">
                    <button type="button" onClick={() => openFile(file)}>
                      <FolderOpen size={16} />
                      Open
                    </button>

                    <button type="button" onClick={() => downloadFile(file)}>
                      <Download size={16} />
                      Download
                    </button>

                    <button type="button" onClick={() => toggleStar(file.id)}>
                      <Star size={16} />
                      {file.starred ? "Remove Star" : "Add Star"}
                    </button>

                    <button
                      className="danger"
                      type="button"
                      onClick={() => moveToTrash(file.id)}
                    >
                      <Trash2 size={16} />
                      Move to Trash
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* ==================================================
          UPLOAD MODAL
      ================================================== */}

      {showUpload && (
        <div className="upload-overlay" onClick={() => setShowUpload(false)}>
          <div
            className="upload-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="upload-modal-header">
              <div>
                <div className="eyebrow">CLOUD STORAGE</div>

                <h2>Upload files</h2>

                <p>Select files from your computer.</p>
              </div>

              <button
                type="button"
                className="close-upload"
                onClick={() => setShowUpload(false)}
              >
                <X size={22} />
              </button>
            </div>

            <div className="upload-modal-body">
              {/* REAL FILE INPUT */}
              <input
                ref={fileInputRef}
                type="file"
                multiple
                style={{ display: "none" }}
                onChange={handleFileSelect}
              />

              {/* DROP AREA */}
              <div
                className={`drop-zone ${dragActive ? "drag-active" : ""}`}
                onDragOver={handleDragOver}
                onDragEnter={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={openFileBrowser}
              >
                <div className="drop-icon">
                  <Upload size={38} />
                </div>

                <h3>Drag & drop your files here</h3>

                <p>or click to browse your computer</p>

                {/* IMPORTANT:
                    This is a real button connected
                    directly to input[type=file]
                */}
                <button
                  type="button"
                  className="browse-button"
                  onClick={(event) => {
                    event.stopPropagation();
                    openFileBrowser();
                  }}
                >
                  Browse files
                </button>
              </div>

              <div className="upload-note">
                You can select multiple files at once.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyFiles;
