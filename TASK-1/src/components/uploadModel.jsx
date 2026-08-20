import React, { useRef, useState } from "react";
import { Upload, X, File, CheckCircle, Trash2 } from "lucide-react";

function UploadModal({ onClose, onUpload }) {
  const inputRef = useRef(null);

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [dragging, setDragging] = useState(false);

  const addFiles = (files) => {
    const newFiles = Array.from(files);

    setSelectedFiles((prev) => {
      const existingNames = new Set(prev.map((file) => file.name));

      const uniqueFiles = newFiles.filter(
        (file) => !existingNames.has(file.name),
      );

      return [...prev, ...uniqueFiles];
    });
  };

  const handleBrowse = () => {
    inputRef.current?.click();
  };

  const handleFileChange = (event) => {
    addFiles(event.target.files);

    // Allows selecting the same file again later
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);

    if (event.dataTransfer.files?.length) {
      addFiles(event.dataTransfer.files);
    }
  };

  const removeFile = (index) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const formatSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";

    const units = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));

    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${units[i]}`;
  };

  const handleUpload = () => {
    if (selectedFiles.length === 0) return;

    onUpload(selectedFiles);
    onClose();
  };

  return (
    <div className="upload-overlay">
      <div className="upload-modal">
        {/* Header */}
        <div className="upload-header">
          <div>
            <p className="upload-eyebrow">CLOUD STORAGE</p>

            <h2>Upload files</h2>

            <p>Select files from your computer.</p>
          </div>

          <button className="upload-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {/* Hidden file input */}
        <input
          ref={inputRef}
          type="file"
          multiple
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        {/* Drop Area */}
        <div
          className={`upload-drop-area ${dragging ? "dragging" : ""}`}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={handleBrowse}
        >
          <div className="upload-icon">
            <Upload size={38} />
          </div>

          <h3>Drag & drop your files here</h3>

          <p>or click to browse your computer</p>

          <button
            type="button"
            className="browse-button"
            onClick={(event) => {
              event.stopPropagation();
              handleBrowse();
            }}
          >
            Browse files
          </button>
        </div>

        {/* Selected Files */}
        {selectedFiles.length > 0 && (
          <div className="selected-files">
            <div className="selected-header">
              <h3>Selected files ({selectedFiles.length})</h3>
            </div>

            <div className="selected-list">
              {selectedFiles.map((file, index) => (
                <div className="selected-file" key={`${file.name}-${index}`}>
                  <div className="file-left">
                    <div className="file-icon">
                      <File size={20} />
                    </div>

                    <div>
                      <strong>{file.name}</strong>

                      <span>{formatSize(file.size)}</span>
                    </div>
                  </div>

                  <button
                    className="remove-file"
                    onClick={() => removeFile(index)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="upload-footer">
          <button className="cancel-button" onClick={onClose}>
            Cancel
          </button>

          <button
            className="upload-submit"
            disabled={selectedFiles.length === 0}
            onClick={handleUpload}
          >
            <CheckCircle size={18} />
            Upload
            {selectedFiles.length > 0 && ` (${selectedFiles.length})`}
          </button>
        </div>
      </div>
    </div>
  );
}

export default UploadModal;
