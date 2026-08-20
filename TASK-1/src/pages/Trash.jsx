import React from "react";

import {
  Trash2,
  RotateCcw,
  X,
  FileText,
  Image,
  FileSpreadsheet,
  File,
} from "lucide-react";

import { useFiles } from "../context/FileContext";

function Trash() {
  const { trash, restoreFile, permanentlyDelete, emptyTrash } = useFiles();

  const getIcon = (file) => {
    if (file.iconType === "pdf") {
      return <FileText size={20} />;
    }

    if (file.iconType === "image") {
      return <Image size={20} />;
    }

    if (file.iconType === "sheet") {
      return <FileSpreadsheet size={20} />;
    }

    return <File size={20} />;
  };

  const handlePermanentDelete = (id) => {
    const confirmed = window.confirm(
      "Permanently delete this file? This cannot be undone.",
    );

    if (confirmed) {
      permanentlyDelete(id);
    }
  };

  const handleEmptyTrash = () => {
    const confirmed = window.confirm("Permanently delete ALL files in Trash?");

    if (confirmed) {
      emptyTrash();
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <p className="eyebrow">RECYCLE BIN</p>

          <h1>Trash</h1>

          <p>Restore deleted files or permanently remove them.</p>
        </div>

        {trash.length > 0 && (
          <button
            type="button"
            className="primary-button"
            onClick={handleEmptyTrash}
          >
            <Trash2 size={16} />
            Empty Trash
          </button>
        )}
      </div>

      <div className="recent-files-card">
        <div className="card-header">
          <div>
            <h3>Deleted Files</h3>

            <p>
              {trash.length} file
              {trash.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {trash.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "80px 20px",
            }}
          >
            <Trash2
              size={52}
              style={{
                opacity: 0.35,
              }}
            />

            <h2>Trash is empty</h2>

            <p>Files moved to Trash will appear here.</p>
          </div>
        ) : (
          <div className="file-table">
            <div className="file-row header-row">
              <span>Name</span>
              <span>Type</span>
              <span>Size</span>
              <span>Deleted</span>
              <span>Actions</span>
            </div>

            {trash.map((file) => (
              <div className="file-row" key={file.id}>
                <div className="file-name">
                  <div className={`file-type ${file.iconType || "file"}`}>
                    {getIcon(file)}
                  </div>

                  <div>
                    <strong>{file.name}</strong>

                    <span>{file.type}</span>
                  </div>
                </div>

                <span>{file.type}</span>

                <span>{file.size}</span>

                <span>
                  {file.deletedAt
                    ? new Date(file.deletedAt).toLocaleDateString()
                    : "Recently"}
                </span>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: "8px",
                  }}
                >
                  <button
                    type="button"
                    className="more-button"
                    title="Restore"
                    onClick={() => restoreFile(file.id)}
                  >
                    <RotateCcw size={16} />
                  </button>

                  <button
                    type="button"
                    className="more-button"
                    title="Permanent Delete"
                    onClick={() => handlePermanentDelete(file.id)}
                    style={{
                      color: "#f87171",
                    }}
                  >
                    <X size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Trash;
