import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  LayoutDashboard,
  Files,
  Star,
  Trash2,
  Settings,
  HelpCircle,
  Search,
  Upload,
  MoreVertical,
  Download,
  ExternalLink,
  RotateCcw,
  X,
  User,
  Bell,
  Shield,
  Moon,
  Save,
  FileText,
  Image,
  Video,
  FileSpreadsheet,
  File,
  Folder,
  HardDrive,
  Activity,
  Grid3X3,
  List,
  Pencil,
  Trash,
  Eye,
} from "lucide-react";

const initialFiles = [
  {
    id: 1,
    name: "Project_Report.pdf",
    size: 2.4,
    sizeText: "2.4 MB",
    type: "PDF Document",
    category: "document",
    starred: true,
    modified: "Today",
  },
  {
    id: 2,
    name: "CloudVault_Dashboard.png",
    size: 1.8,
    sizeText: "1.8 MB",
    type: "Image",
    category: "image",
    starred: false,
    modified: "Yesterday",
  },
  {
    id: 3,
    name: "Project_Data.xlsx",
    size: 0.856,
    sizeText: "856 KB",
    type: "Spreadsheet",
    category: "spreadsheet",
    starred: false,
    modified: "Aug 14",
  },
  {
    id: 4,
    name: "Presentation.mp4",
    size: 1.6,
    sizeText: "1.6 GB",
    type: "Video",
    category: "video",
    starred: false,
    modified: "Aug 12",
  },
];

function App() {
  const fileInputRef = useRef(null);

  const [activePage, setActivePage] = useState("dashboard");
  const [files, setFiles] = useState(() => {
    const saved = localStorage.getItem("cloudvault-files");
    return saved ? JSON.parse(saved) : initialFiles;
  });

  const [trash, setTrash] = useState(() => {
    const saved = localStorage.getItem("cloudvault-trash");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState("list");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem("cloudvault-profile");

    return saved
      ? JSON.parse(saved)
      : {
          name: "Vimala",
          email: "vimala@gmail.com",
        };
  });

  const [editProfile, setEditProfile] = useState(false);

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("cloudvault-settings");

    return saved
      ? JSON.parse(saved)
      : {
          notifications: true,
          darkMode: true,
        };
  });

  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("cloudvault-files", JSON.stringify(files));
  }, [files]);

  useEffect(() => {
    localStorage.setItem("cloudvault-trash", JSON.stringify(trash));
  }, [trash]);

  useEffect(() => {
    localStorage.setItem("cloudvault-profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("cloudvault-settings", JSON.stringify(settings));
  }, [settings]);

  const showToast = (message) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2500);
  };

  const getFileIcon = (file) => {
    if (file.category === "image") return <Image size={20} />;
    if (file.category === "video") return <Video size={20} />;
    if (file.category === "spreadsheet") return <FileSpreadsheet size={20} />;
    if (file.category === "document") return <FileText size={20} />;

    return <File size={20} />;
  };

  const getCategory = (fileName) => {
    const extension = fileName.split(".").pop()?.toLowerCase();

    if (["jpg", "jpeg", "png", "gif", "webp"].includes(extension))
      return "image";

    if (["mp4", "mov", "avi", "mkv", "webm"].includes(extension))
      return "video";

    if (["xlsx", "xls", "csv"].includes(extension)) return "spreadsheet";

    if (["pdf", "doc", "docx", "txt", "ppt", "pptx"].includes(extension))
      return "document";

    return "file";
  };

  const getType = (category) => {
    if (category === "image") return "Image";
    if (category === "video") return "Video";
    if (category === "spreadsheet") return "Spreadsheet";
    if (category === "document") return "Document";

    return "File";
  };

  const addFiles = (selectedFiles) => {
    const newFiles = Array.from(selectedFiles).map((file, index) => {
      const category = getCategory(file.name);

      return {
        id: Date.now() + index,
        name: file.name,
        size: file.size / (1024 * 1024),
        sizeText:
          file.size > 1024 * 1024
            ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
            : `${Math.max(1, Math.round(file.size / 1024))} KB`,
        type: getType(category),
        category,
        starred: false,
        modified: "Just now",
        objectUrl: URL.createObjectURL(file),
      };
    });

    setFiles((prev) => [...newFiles, ...prev]);
    setUploadOpen(false);

    if (newFiles.length > 0) {
      showToast(
        `${newFiles.length} file${newFiles.length > 1 ? "s" : ""} uploaded successfully`,
      );
    }
  };

  const handleBrowse = (event) => {
    if (event.target.files?.length) {
      addFiles(event.target.files);
      event.target.value = "";
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);

    if (event.dataTransfer.files?.length) {
      addFiles(event.dataTransfer.files);
    }
  };

  const moveToTrash = (file) => {
    setFiles((prev) => prev.filter((item) => item.id !== file.id));
    setTrash((prev) => [...prev, file]);

    showToast(`${file.name} moved to Trash`);
  };

  const restoreFile = (file) => {
    setTrash((prev) => prev.filter((item) => item.id !== file.id));
    setFiles((prev) => [file, ...prev]);

    showToast(`${file.name} restored`);
  };

  const permanentDelete = (file) => {
    setTrash((prev) => prev.filter((item) => item.id !== file.id));
    showToast(`${file.name} permanently deleted`);
  };

  const toggleStar = (file) => {
    setFiles((prev) =>
      prev.map((item) =>
        item.id === file.id ? { ...item, starred: !item.starred } : item,
      ),
    );
  };

  const openFile = (file) => {
    if (file.objectUrl) {
      window.open(file.objectUrl, "_blank");
      showToast(`Opening ${file.name}`);
      return;
    }

    showToast(
      `${file.name} is a demo file. Upload the real file to preview it.`,
    );
  };

  const downloadFile = (file) => {
    if (file.objectUrl) {
      const link = document.createElement("a");
      link.href = file.objectUrl;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      link.remove();

      showToast(`${file.name} download started`);
    } else {
      showToast("Demo file cannot be downloaded");
    }
  };

  const filteredFiles = useMemo(() => {
    return files.filter((file) =>
      file.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [files, search]);

  const starredFiles = files.filter((file) => file.starred);

  const storageUsed = files.reduce(
    (total, file) => total + Number(file.size || 0),
    0,
  );

  const storagePercent = Math.min(100, Math.round((storageUsed / 10) * 100));

  const pageTitle = {
    dashboard: "Dashboard",
    files: "My Files",
    starred: "Starred",
    trash: "Trash",
    settings: "Settings",
    help: "Help & Support",
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        html, body, #root {
          margin: 0;
          min-height: 100%;
          width: 100%;
        }

        body {
          font-family:
            Inter,
            ui-sans-serif,
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;

          background:
            radial-gradient(
              circle at 15% 10%,
              rgba(197, 210, 255, 0.65),
              transparent 28%
            ),
            radial-gradient(
              circle at 85% 85%,
              rgba(225, 214, 255, 0.55),
              transparent 30%
            ),
            #f7f8fc;

          color: #17233f;
        }

        button,
        input {
          font: inherit;
        }

        button {
          cursor: pointer;
        }

        .app {
          min-height: 100vh;
          display: flex;
        }

        .sidebar {
          width: 250px;
          min-height: 100vh;
          background: rgba(255,255,255,0.78);
          backdrop-filter: blur(20px);
          border-right: 1px solid #e5e8f0;
          padding: 25px 16px;
          position: fixed;
          left: 0;
          top: 0;
          bottom: 0;
          z-index: 20;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 8px 10px 28px;
          font-weight: 800;
          font-size: 19px;
          color: #23345b;
        }

        .brand-icon {
          width: 37px;
          height: 37px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          color: white;
          background: linear-gradient(135deg,#7185f8,#9c8df4);
          box-shadow: 0 8px 22px rgba(100,115,220,.22);
        }

        .nav-label {
          padding: 12px 12px 7px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          color: #9aa4ba;
        }

        .nav-item {
          width: 100%;
          border: 0;
          background: transparent;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 13px;
          border-radius: 10px;
          color: #68738c;
          margin: 3px 0;
          text-align: left;
          transition: .2s;
        }

        .nav-item:hover {
          background: #f0f2fa;
          color: #5368e8;
        }

        .nav-item.active {
          background: #edf0ff;
          color: #566ae9;
          font-weight: 700;
        }

        .sidebar-bottom {
          position: absolute;
          left: 16px;
          right: 16px;
          bottom: 20px;
        }

        .storage-box {
          padding: 15px;
          background: #f5f6fb;
          border: 1px solid #e5e8f0;
          border-radius: 14px;
          margin-bottom: 12px;
        }

        .storage-head {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #66718a;
        }

        .progress {
          height: 7px;
          background: #e3e6ef;
          border-radius: 20px;
          overflow: hidden;
          margin: 10px 0 7px;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg,#7186f6,#9b8ef5);
          border-radius: inherit;
        }

        .profile-mini {
          width: 100%;
          border: 1px solid #e5e8f0;
          background: white;
          padding: 10px;
          border-radius: 13px;
          display: flex;
          align-items: center;
          gap: 10px;
          text-align: left;
        }

        .avatar {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #e9edff;
          color: #5c70e8;
          display: grid;
          place-items: center;
          font-weight: 800;
        }

        .main {
          margin-left: 250px;
          width: calc(100% - 250px);
          min-height: 100vh;
          padding: 28px 34px;
        }

        .topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 32px;
        }

        .breadcrumb {
          color: #9aa4ba;
          font-size: 13px;
        }

        .breadcrumb strong {
          color: #344363;
        }

        .top-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .icon-button {
          width: 39px;
          height: 39px;
          border: 1px solid #e2e6ef;
          background: rgba(255,255,255,.8);
          border-radius: 10px;
          color: #68738c;
          display: grid;
          place-items: center;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 25px;
        }

        .eyebrow {
          color: #6478ed;
          font-size: 11px;
          letter-spacing: 1.8px;
          font-weight: 800;
          margin: 0 0 7px;
        }

        h1 {
          margin: 0;
          font-size: 32px;
          letter-spacing: -.8px;
          color: #1d2d50;
        }

        .subtitle {
          color: #7a849a;
          margin: 8px 0 0;
          font-size: 14px;
        }

        .primary-button {
          border: 0;
          color: white;
          background: linear-gradient(135deg,#667cf1,#887bf1);
          padding: 11px 17px;
          border-radius: 10px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-weight: 700;
          box-shadow: 0 8px 20px rgba(91,105,220,.18);
        }

        .primary-button:hover {
          transform: translateY(-1px);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 16px;
          margin-bottom: 20px;
        }

        .stat-card {
          background: rgba(255,255,255,.82);
          border: 1px solid #e4e7ef;
          border-radius: 16px;
          padding: 19px;
          display: flex;
          align-items: center;
          gap: 14px;
          box-shadow: 0 8px 30px rgba(42,53,87,.04);
        }

        .stat-icon {
          width: 44px;
          height: 44px;
          border-radius: 13px;
          display: grid;
          place-items: center;
          color: #667af0;
          background: #eef1ff;
        }

        .stat-label {
          color: #8791a8;
          font-size: 12px;
          margin-bottom: 3px;
        }

        .stat-value {
          font-size: 23px;
          font-weight: 800;
          color: #26385d;
        }

        .stat-small {
          color: #9aa3b8;
          font-size: 11px;
          margin-top: 2px;
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: 1.25fr .75fr;
          gap: 18px;
        }

        .card {
          background: rgba(255,255,255,.82);
          border: 1px solid #e4e7ef;
          border-radius: 17px;
          padding: 21px;
          box-shadow: 0 8px 30px rgba(42,53,87,.04);
        }

        .card-title {
          font-size: 16px;
          font-weight: 800;
          color: #27385b;
          margin: 0;
        }

        .card-subtitle {
          font-size: 12px;
          color: #929bb0;
          margin: 5px 0 18px;
        }

        .usage-number {
          font-size: 28px;
          font-weight: 800;
          color: #27385b;
        }

        .usage-progress {
          height: 12px;
          background: #e8eaf2;
          border-radius: 30px;
          overflow: hidden;
          margin: 15px 0 9px;
        }

        .usage-progress div {
          height: 100%;
          background: linear-gradient(90deg,#778bf4,#a08ff1);
          border-radius: inherit;
        }

        .usage-row {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #8993a9;
        }

        .activity-item {
          display: flex;
          gap: 12px;
          align-items: center;
          padding: 12px 0;
          border-bottom: 1px solid #edf0f5;
        }

        .activity-icon {
          width: 37px;
          height: 37px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          color: #687bf0;
          background: #eef1ff;
        }

        .activity-name {
          font-size: 13px;
          font-weight: 700;
          color: #354563;
        }

        .activity-time {
          color: #9aa3b7;
          font-size: 11px;
          margin-top: 3px;
        }

        .files-card {
          background: rgba(255,255,255,.84);
          border: 1px solid #e4e7ef;
          border-radius: 17px;
          overflow: hidden;
          box-shadow: 0 8px 30px rgba(42,53,87,.04);
        }

        .files-toolbar {
          padding: 17px 19px;
          border-bottom: 1px solid #e8ebf1;
          display: flex;
          gap: 12px;
          align-items: center;
          justify-content: space-between;
        }

        .search-box {
          position: relative;
          flex: 1;
          max-width: 480px;
        }

        .search-box svg {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #9ba5ba;
        }

        .search-box input {
          width: 100%;
          border: 1px solid #e0e4ed;
          background: #f8f9fc;
          border-radius: 10px;
          padding: 10px 12px 10px 38px;
          outline: none;
          color: #34435f;
        }

        .search-box input:focus {
          border-color: #8291ee;
          background: white;
        }

        .view-buttons {
          display: flex;
          gap: 5px;
        }

        .view-button {
          border: 1px solid #e2e6ef;
          background: white;
          color: #8b95aa;
          width: 36px;
          height: 36px;
          border-radius: 9px;
          display: grid;
          place-items: center;
        }

        .view-button.active {
          background: #edf0ff;
          color: #6175ec;
        }

        .file-table {
          width: 100%;
        }

        .table-header,
        .file-row {
          display: grid;
          grid-template-columns: 2fr 1fr .8fr .8fr 50px;
          align-items: center;
          gap: 15px;
          padding: 14px 19px;
        }

        .table-header {
          color: #9aa3b6;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
          background: #fafbfc;
        }

        .file-row {
          border-top: 1px solid #edf0f4;
          min-height: 68px;
        }

        .file-row:hover {
          background: #fafbff;
        }

        .file-name {
          display: flex;
          align-items: center;
          gap: 11px;
          min-width: 0;
        }

        .file-icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: #eef1ff;
          color: #6579ef;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .file-title {
          font-size: 13px;
          font-weight: 700;
          color: #34435e;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .file-subtitle {
          color: #a0a8b9;
          font-size: 11px;
          margin-top: 3px;
        }

        .table-text {
          color: #758098;
          font-size: 12px;
        }

        .row-actions {
          display: flex;
          justify-content: flex-end;
        }

        .more-button {
          width: 34px;
          height: 34px;
          border: 0;
          background: transparent;
          color: #9ba4b7;
          display: grid;
          place-items: center;
          border-radius: 8px;
        }

        .more-button:hover {
          background: #eef1f8;
        }

        .empty-state {
          padding: 70px 20px;
          text-align: center;
          color: #929bad;
        }

        .empty-icon {
          width: 55px;
          height: 55px;
          border-radius: 16px;
          background: #eef1ff;
          color: #7485ed;
          display: grid;
          place-items: center;
          margin: 0 auto 12px;
        }

        .upload-overlay {
          position: fixed;
          inset: 0;
          background: rgba(25,31,50,.32);
          backdrop-filter: blur(7px);
          z-index: 100;
          display: grid;
          place-items: center;
          padding: 20px;
        }

        .upload-modal {
          width: min(700px,100%);
          background: white;
          border-radius: 20px;
          border: 1px solid #e1e5ee;
          box-shadow: 0 25px 80px rgba(30,40,75,.2);
          overflow: hidden;
        }

        .modal-header {
          padding: 22px 24px;
          border-bottom: 1px solid #e8ebf1;
          display: flex;
          justify-content: space-between;
        }

        .modal-header h2 {
          margin: 0;
          color: #26385c;
          font-size: 20px;
        }

        .modal-header p {
          margin: 5px 0 0;
          color: #9099ac;
          font-size: 12px;
        }

        .close-button {
          border: 0;
          background: transparent;
          color: #8d97aa;
        }

        .drop-zone {
          margin: 24px;
          padding: 55px 20px;
          border: 1.5px dashed #9ca9ed;
          background: #f7f8ff;
          border-radius: 17px;
          text-align: center;
          transition: .2s;
        }

        .drop-zone.dragging {
          background: #edf0ff;
          border-color: #667cf0;
        }

        .upload-icon {
          width: 64px;
          height: 64px;
          border-radius: 18px;
          display: grid;
          place-items: center;
          margin: 0 auto 17px;
          color: #667cf0;
          background: #e9edff;
        }

        .drop-zone h3 {
          color: #344363;
          margin: 0 0 6px;
          font-size: 16px;
        }

        .drop-zone p {
          color: #9aa3b6;
          font-size: 12px;
          margin: 0 0 18px;
        }

        .browse-button {
          border: 0;
          background: #667cf0;
          color: white;
          padding: 10px 17px;
          border-radius: 9px;
          font-weight: 700;
        }

        .settings-grid {
          display: grid;
          grid-template-columns: repeat(2,1fr);
          gap: 17px;
        }

        .settings-card {
          background: rgba(255,255,255,.84);
          border: 1px solid #e4e7ef;
          border-radius: 16px;
          padding: 20px;
        }

        .settings-title {
          display: flex;
          gap: 11px;
          color: #667af0;
          margin-bottom: 20px;
        }

        .settings-title h3 {
          margin: 0;
          color: #34435f;
          font-size: 15px;
        }

        .settings-title p {
          margin: 4px 0 0;
          color: #98a1b4;
          font-size: 11px;
        }

        .setting-item,
        .toggle-row,
        .security-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 13px 0;
          border-top: 1px solid #edf0f5;
          font-size: 13px;
        }

        .setting-item span,
        .toggle-row span,
        .security-item span {
          color: #8993a7;
        }

        .setting-item strong,
        .toggle-row strong {
          color: #42516d;
        }

        .toggle {
          width: 42px;
          height: 24px;
          border: 0;
          border-radius: 20px;
          padding: 3px;
          background: #dce0e9;
        }

        .toggle span {
          display: block;
          width: 18px;
          height: 18px;
          background: white;
          border-radius: 50%;
          transition: .2s;
        }

        .toggle.active {
          background: #6f82ef;
        }

        .toggle.active span {
          transform: translateX(18px);
        }

        .status {
          color: #5c78c9 !important;
          background: #edf3ff;
          padding: 5px 9px;
          border-radius: 20px;
          font-size: 11px;
        }

        .help-card {
          max-width: 850px;
        }

        .help-item {
          padding: 17px 0;
          border-bottom: 1px solid #edf0f5;
        }

        .help-item strong {
          display: block;
          color: #394967;
          margin-bottom: 5px;
        }

        .help-item p {
          margin: 0;
          color: #8993a8;
          font-size: 13px;
          line-height: 1.6;
        }

        .profile-modal {
          position: fixed;
          top: 72px;
          right: 30px;
          width: 310px;
          background: white;
          border: 1px solid #e2e6ef;
          border-radius: 16px;
          box-shadow: 0 20px 60px rgba(30,40,70,.15);
          z-index: 80;
          padding: 20px;
        }

        .profile-modal h3 {
          margin: 0 0 18px;
          color: #34435f;
        }

        .profile-input {
          width: 100%;
          padding: 10px 11px;
          border: 1px solid #dfe3ec;
          border-radius: 9px;
          margin-bottom: 10px;
          outline: none;
        }

        .profile-input:focus {
          border-color: #7285ec;
        }

        .profile-actions {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          margin-top: 8px;
        }

        .secondary-button {
          border: 1px solid #dfe3ec;
          background: white;
          color: #69748a;
          padding: 9px 13px;
          border-radius: 9px;
        }

        .toast {
          position: fixed;
          bottom: 25px;
          right: 25px;
          background: #283653;
          color: white;
          padding: 12px 16px;
          border-radius: 10px;
          font-size: 13px;
          box-shadow: 0 10px 30px rgba(20,30,60,.2);
          z-index: 200;
        }

        @media (max-width: 1050px) {
          .stats-grid {
            grid-template-columns: repeat(2,1fr);
          }

          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 800px) {
          .sidebar {
            width: 72px;
            padding: 18px 10px;
          }

          .brand span,
          .nav-label,
          .nav-item span,
          .storage-box,
          .profile-mini div {
            display: none;
          }

          .brand {
            justify-content: center;
            padding-bottom: 25px;
          }

          .nav-item {
            justify-content: center;
          }

          .sidebar-bottom {
            left: 10px;
            right: 10px;
          }

          .main {
            margin-left: 72px;
            width: calc(100% - 72px);
            padding: 20px;
          }

          .settings-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }

          .page-header {
            align-items: flex-start;
            gap: 15px;
            flex-direction: column;
          }

          .table-header {
            display: none;
          }

          .file-row {
            grid-template-columns: 1fr 40px;
          }

          .file-row > .table-text {
            display: none;
          }
        }
      `}</style>

      <div className="app">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-icon">
              <HardDrive size={20} />
            </div>
            <span>CloudVault</span>
          </div>

          <div className="nav-label">MAIN</div>

          <button
            className={`nav-item ${activePage === "dashboard" ? "active" : ""}`}
            onClick={() => setActivePage("dashboard")}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </button>

          <button
            className={`nav-item ${activePage === "files" ? "active" : ""}`}
            onClick={() => setActivePage("files")}
          >
            <Files size={18} />
            <span>My Files</span>
          </button>

          <button
            className={`nav-item ${activePage === "starred" ? "active" : ""}`}
            onClick={() => setActivePage("starred")}
          >
            <Star size={18} />
            <span>Starred</span>
          </button>

          <button
            className={`nav-item ${activePage === "trash" ? "active" : ""}`}
            onClick={() => setActivePage("trash")}
          >
            <Trash2 size={18} />
            <span>Trash</span>
          </button>

          <div className="nav-label">SUPPORT</div>

          <button
            className={`nav-item ${activePage === "settings" ? "active" : ""}`}
            onClick={() => setActivePage("settings")}
          >
            <Settings size={18} />
            <span>Settings</span>
          </button>

          <button
            className={`nav-item ${activePage === "help" ? "active" : ""}`}
            onClick={() => setActivePage("help")}
          >
            <HelpCircle size={18} />
            <span>Help & Support</span>
          </button>

          <div className="sidebar-bottom">
            <div className="storage-box">
              <div className="storage-head">
                <span>Storage</span>
                <span>{storageUsed.toFixed(1)} GB / 10 GB</span>
              </div>

              <div className="progress">
                <div
                  className="progress-fill"
                  style={{ width: `${storagePercent}%` }}
                />
              </div>

              <div className="storage-head">
                <span>{storageUsed.toFixed(1)} GB used</span>
                <span>{Math.max(0, 10 - storageUsed).toFixed(1)} GB free</span>
              </div>
            </div>

            <button
              className="profile-mini"
              onClick={() => setProfileOpen(!profileOpen)}
            >
              <div className="avatar">
                {profile.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <strong style={{ fontSize: 12, color: "#3e4c68" }}>
                  {profile.name}
                </strong>

                <div
                  style={{
                    fontSize: 10,
                    color: "#9aa3b5",
                    marginTop: 2,
                  }}
                >
                  {profile.email}
                </div>
              </div>
            </button>
          </div>
        </aside>

        {/* MAIN */}
        <main className="main">
          <div className="topbar">
            <div className="breadcrumb">
              CloudVault &nbsp;/&nbsp; <strong>{pageTitle[activePage]}</strong>
            </div>

            <div className="top-actions">
              <button
                className="icon-button"
                onClick={() => setUploadOpen(true)}
                title="Upload"
              >
                <Upload size={18} />
              </button>

              <button
                className="icon-button"
                onClick={() => setProfileOpen(!profileOpen)}
                title="Profile"
              >
                <User size={18} />
              </button>
            </div>
          </div>

          {/* DASHBOARD */}
          {activePage === "dashboard" && (
            <>
              <div className="page-header">
                <div>
                  <p className="eyebrow">CLOUD STORAGE</p>
                  <h1>Welcome back, {profile.name}</h1>
                  <p className="subtitle">
                    Manage, organize and protect your files in one secure
                    workspace.
                  </p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => setUploadOpen(true)}
                >
                  <Upload size={17} />
                  Upload Files
                </button>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">
                    <HardDrive size={20} />
                  </div>

                  <div>
                    <div className="stat-label">Storage Used</div>
                    <div className="stat-value">
                      {storageUsed.toFixed(1)} GB
                    </div>
                    <div className="stat-small">of 10 GB</div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">
                    <Files size={20} />
                  </div>

                  <div>
                    <div className="stat-label">Total Files</div>
                    <div className="stat-value">{files.length}</div>
                    <div className="stat-small">Stored files</div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">
                    <Star size={20} />
                  </div>

                  <div>
                    <div className="stat-label">Starred</div>
                    <div className="stat-value">{starredFiles.length}</div>
                    <div className="stat-small">Important files</div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">
                    <Trash2 size={20} />
                  </div>

                  <div>
                    <div className="stat-label">Trash</div>
                    <div className="stat-value">{trash.length}</div>
                    <div className="stat-small">Deleted files</div>
                  </div>
                </div>
              </div>

              <div className="dashboard-grid">
                <div className="card">
                  <h3 className="card-title">Storage Overview</h3>
                  <p className="card-subtitle">
                    Your current CloudVault storage usage
                  </p>

                  <div className="usage-number">{storagePercent}% used</div>

                  <div className="usage-progress">
                    <div
                      style={{
                        width: `${storagePercent}%`,
                      }}
                    />
                  </div>

                  <div className="usage-row">
                    <span>{storageUsed.toFixed(1)} GB used</span>
                    <span>
                      {Math.max(0, 10 - storageUsed).toFixed(1)} GB available
                    </span>
                  </div>
                </div>

                <div className="card">
                  <h3 className="card-title">Recent Activity</h3>
                  <p className="card-subtitle">Latest file activity</p>

                  {files.slice(0, 4).map((file) => (
                    <div className="activity-item" key={file.id}>
                      <div className="activity-icon">{getFileIcon(file)}</div>

                      <div>
                        <div className="activity-name">{file.name}</div>
                        <div className="activity-time">
                          Modified {file.modified}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* FILES */}
          {(activePage === "files" || activePage === "starred") && (
            <>
              <div className="page-header">
                <div>
                  <p className="eyebrow">FILE MANAGEMENT</p>
                  <h1>
                    {activePage === "starred" ? "Starred Files" : "My Files"}
                  </h1>
                  <p className="subtitle">
                    {activePage === "starred"
                      ? "Quick access to your important files."
                      : "Manage, organize and access your cloud files."}
                  </p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => setUploadOpen(true)}
                >
                  <Upload size={17} />
                  Upload Files
                </button>
              </div>

              <div className="files-card">
                <div className="files-toolbar">
                  <div className="search-box">
                    <Search size={17} />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search your files..."
                    />
                  </div>

                  <div className="view-buttons">
                    <button
                      className={`view-button ${
                        viewMode === "list" ? "active" : ""
                      }`}
                      onClick={() => setViewMode("list")}
                    >
                      <List size={17} />
                    </button>

                    <button
                      className={`view-button ${
                        viewMode === "grid" ? "active" : ""
                      }`}
                      onClick={() => setViewMode("grid")}
                    >
                      <Grid3X3 size={17} />
                    </button>
                  </div>
                </div>

                {filteredFiles.filter((file) =>
                  activePage === "starred" ? file.starred : true,
                ).length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <Files size={25} />
                    </div>
                    <strong>No files found</strong>
                    <div style={{ marginTop: 5 }}>
                      Upload a file or change your search.
                    </div>
                  </div>
                ) : (
                  <div className="file-table">
                    <div className="table-header">
                      <span>Name</span>
                      <span>Type</span>
                      <span>Size</span>
                      <span>Modified</span>
                      <span />
                    </div>

                    {filteredFiles
                      .filter((file) =>
                        activePage === "starred" ? file.starred : true,
                      )
                      .map((file) => (
                        <div className="file-row" key={file.id}>
                          <div className="file-name">
                            <div className="file-icon">{getFileIcon(file)}</div>

                            <div>
                              <div className="file-title">{file.name}</div>

                              <div className="file-subtitle">
                                {file.starred ? "Starred" : "Cloud file"}
                              </div>
                            </div>
                          </div>

                          <div className="table-text">{file.type}</div>

                          <div className="table-text">{file.sizeText}</div>

                          <div className="table-text">{file.modified}</div>

                          <div className="row-actions">
                            <button
                              className="more-button"
                              onClick={() =>
                                setSelectedFile(
                                  selectedFile?.id === file.id ? null : file,
                                )
                              }
                            >
                              <MoreVertical size={18} />
                            </button>

                            {selectedFile?.id === file.id && (
                              <div
                                style={{
                                  position: "absolute",
                                  marginTop: 35,
                                  marginRight: 20,
                                  background: "white",
                                  border: "1px solid #e1e5ed",
                                  borderRadius: 12,
                                  padding: 6,
                                  width: 180,
                                  boxShadow: "0 15px 40px rgba(30,40,70,.15)",
                                  zIndex: 50,
                                }}
                              >
                                <button
                                  className="nav-item"
                                  onClick={() => {
                                    openFile(file);
                                    setSelectedFile(null);
                                  }}
                                >
                                  <Eye size={16} />
                                  <span>Open file</span>
                                </button>

                                <button
                                  className="nav-item"
                                  onClick={() => {
                                    downloadFile(file);
                                    setSelectedFile(null);
                                  }}
                                >
                                  <Download size={16} />
                                  <span>Download</span>
                                </button>

                                <button
                                  className="nav-item"
                                  onClick={() => {
                                    toggleStar(file);
                                    setSelectedFile(null);
                                  }}
                                >
                                  <Star size={16} />
                                  <span>
                                    {file.starred ? "Remove Star" : "Add Star"}
                                  </span>
                                </button>

                                <button
                                  className="nav-item"
                                  onClick={() => {
                                    moveToTrash(file);
                                    setSelectedFile(null);
                                  }}
                                  style={{ color: "#d45d70" }}
                                >
                                  <Trash size={16} />
                                  <span>Move to Trash</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* TRASH */}
          {activePage === "trash" && (
            <>
              <div className="page-header">
                <div>
                  <p className="eyebrow">RECYCLE BIN</p>
                  <h1>Trash</h1>
                  <p className="subtitle">
                    Restore deleted files or permanently remove them.
                  </p>
                </div>

                {trash.length > 0 && (
                  <button
                    className="secondary-button"
                    onClick={() => {
                      if (
                        window.confirm("Permanently delete all files in Trash?")
                      ) {
                        setTrash([]);
                        showToast("Trash emptied");
                      }
                    }}
                  >
                    Empty Trash
                  </button>
                )}
              </div>

              <div className="files-card">
                {trash.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <Trash2 size={25} />
                    </div>

                    <strong>Trash is empty</strong>

                    <div style={{ marginTop: 5 }}>
                      Deleted files will appear here.
                    </div>
                  </div>
                ) : (
                  <div className="file-table">
                    <div className="table-header">
                      <span>Name</span>
                      <span>Type</span>
                      <span>Size</span>
                      <span>Actions</span>
                      <span />
                    </div>

                    {trash.map((file) => (
                      <div className="file-row" key={file.id}>
                        <div className="file-name">
                          <div className="file-icon">{getFileIcon(file)}</div>

                          <div>
                            <div className="file-title">{file.name}</div>
                            <div className="file-subtitle">Deleted</div>
                          </div>
                        </div>

                        <div className="table-text">{file.type}</div>

                        <div className="table-text">{file.sizeText}</div>

                        <div
                          style={{
                            display: "flex",
                            gap: 7,
                          }}
                        >
                          <button
                            className="secondary-button"
                            onClick={() => restoreFile(file)}
                          >
                            <RotateCcw size={14} />
                            Restore
                          </button>

                          <button
                            className="secondary-button"
                            style={{
                              color: "#d45d70",
                            }}
                            onClick={() => {
                              if (
                                window.confirm(
                                  `Permanently delete ${file.name}?`,
                                )
                              ) {
                                permanentDelete(file);
                              }
                            }}
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>
                        </div>

                        <span />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* SETTINGS */}
          {activePage === "settings" && (
            <>
              <div className="page-header">
                <div>
                  <p className="eyebrow">PREFERENCES</p>
                  <h1>Settings</h1>
                  <p className="subtitle">
                    Manage your CloudVault account and preferences.
                  </p>
                </div>
              </div>

              <div className="settings-grid">
                <div className="settings-card">
                  <div className="settings-title">
                    <User size={21} />
                    <div>
                      <h3>Account</h3>
                      <p>Your account information</p>
                    </div>
                  </div>

                  <div className="setting-item">
                    <span>Name</span>
                    <strong>{profile.name}</strong>
                  </div>

                  <div className="setting-item">
                    <span>Email</span>
                    <strong>{profile.email}</strong>
                  </div>

                  <button
                    className="secondary-button"
                    style={{ marginTop: 15 }}
                    onClick={() => setProfileOpen(true)}
                  >
                    <Pencil size={14} />
                    Edit Profile
                  </button>
                </div>

                <div className="settings-card">
                  <div className="settings-title">
                    <Bell size={21} />
                    <div>
                      <h3>Notifications</h3>
                      <p>Control your notifications</p>
                    </div>
                  </div>

                  <div className="toggle-row">
                    <div>
                      <strong>Email Notifications</strong>
                      <span
                        style={{
                          display: "block",
                          marginTop: 4,
                          fontSize: 11,
                        }}
                      >
                        Receive updates about your files.
                      </span>
                    </div>

                    <button
                      className={`toggle ${
                        settings.notifications ? "active" : ""
                      }`}
                      onClick={() =>
                        setSettings((prev) => ({
                          ...prev,
                          notifications: !prev.notifications,
                        }))
                      }
                    >
                      <span />
                    </button>
                  </div>
                </div>

                <div className="settings-card">
                  <div className="settings-title">
                    <Moon size={21} />
                    <div>
                      <h3>Appearance</h3>
                      <p>Customize your interface</p>
                    </div>
                  </div>

                  <div className="toggle-row">
                    <div>
                      <strong>Dark Mode</strong>
                      <span
                        style={{
                          display: "block",
                          marginTop: 4,
                          fontSize: 11,
                        }}
                      >
                        CloudVault uses a clean pastel interface.
                      </span>
                    </div>

                    <button
                      className={`toggle ${settings.darkMode ? "active" : ""}`}
                      onClick={() =>
                        setSettings((prev) => ({
                          ...prev,
                          darkMode: !prev.darkMode,
                        }))
                      }
                    >
                      <span />
                    </button>
                  </div>
                </div>

                <div className="settings-card">
                  <div className="settings-title">
                    <Shield size={21} />
                    <div>
                      <h3>Privacy & Security</h3>
                      <p>Protect your CloudVault account</p>
                    </div>
                  </div>

                  <div className="security-item">
                    <span>Two-factor authentication</span>
                    <span className="status">Enabled</span>
                  </div>

                  <div className="security-item">
                    <span>Storage encryption</span>
                    <span className="status">Active</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* HELP */}
          {activePage === "help" && (
            <>
              <div className="page-header">
                <div>
                  <p className="eyebrow">SUPPORT</p>
                  <h1>Help & Support</h1>
                  <p className="subtitle">
                    Learn how to use your CloudVault workspace.
                  </p>
                </div>
              </div>

              <div className="card help-card">
                <div className="help-item">
                  <strong>How do I upload files?</strong>
                  <p>
                    Click Upload Files and select files from your computer, or
                    drag and drop them into the upload area.
                  </p>
                </div>

                <div className="help-item">
                  <strong>Where are deleted files?</strong>
                  <p>
                    Files moved to Trash remain there until you restore them or
                    permanently delete them.
                  </p>
                </div>

                <div className="help-item">
                  <strong>Can I restore deleted files?</strong>
                  <p>Yes. Open Trash and click Restore beside the file.</p>
                </div>

                <div className="help-item">
                  <strong>Can I preview uploaded files?</strong>
                  <p>
                    Images, PDFs and other browser-supported files can open in a
                    new browser tab when uploaded from your device.
                  </p>
                </div>
              </div>
            </>
          )}
        </main>

        {/* UPLOAD MODAL */}
        {uploadOpen && (
          <div className="upload-overlay">
            <div className="upload-modal">
              <div className="modal-header">
                <div>
                  <p className="eyebrow">CLOUD STORAGE</p>
                  <h2>Upload files</h2>
                  <p>Select files from your computer.</p>
                </div>

                <button
                  className="close-button"
                  onClick={() => setUploadOpen(false)}
                >
                  <X size={22} />
                </button>
              </div>

              <div
                className={`drop-zone ${dragging ? "dragging" : ""}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
              >
                <div className="upload-icon">
                  <Upload size={30} />
                </div>

                <h3>
                  {dragging
                    ? "Drop your files here"
                    : "Drag & drop your files here"}
                </h3>

                <p>or click to browse your computer</p>

                <button
                  className="browse-button"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Browse files
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  hidden
                  onChange={handleBrowse}
                />
              </div>
            </div>
          </div>
        )}

        {/* PROFILE */}
        {profileOpen && (
          <div className="profile-modal">
            <h3>Edit Profile</h3>

            <input
              className="profile-input"
              value={profile.name}
              onChange={(e) =>
                setProfile((prev) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
              placeholder="Name"
            />

            <input
              className="profile-input"
              value={profile.email}
              onChange={(e) =>
                setProfile((prev) => ({
                  ...prev,
                  email: e.target.value,
                }))
              }
              placeholder="Email"
            />

            <div className="profile-actions">
              <button
                className="secondary-button"
                onClick={() => setProfileOpen(false)}
              >
                Cancel
              </button>

              <button
                className="primary-button"
                onClick={() => {
                  setProfileOpen(false);
                  showToast("Profile updated successfully");
                }}
              >
                <Save size={14} />
                Save
              </button>
            </div>
          </div>
        )}

        {toast && <div className="toast">{toast}</div>}
      </div>
    </>
  );
}

export default App;
