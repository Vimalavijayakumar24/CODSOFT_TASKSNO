import {
  Star,
  FileText,
  Image,
  FileSpreadsheet,
  MoreVertical,
  Search,
} from "lucide-react";

function Starred() {
  const files = [
    {
      name: "Project_Report.pdf",
      type: "PDF Document",
      size: "2.4 MB",
      modified: "Today",
      icon: <FileText size={19} />,
    },
    {
      name: "CloudVault_Dashboard.png",
      type: "Image",
      size: "1.8 MB",
      modified: "Yesterday",
      icon: <Image size={19} />,
    },
    {
      name: "Project_Data.xlsx",
      type: "Spreadsheet",
      size: "856 KB",
      modified: "Aug 14",
      icon: <FileSpreadsheet size={19} />,
    },
  ];

  return (
    <div className="page-content">
      <div className="welcome-section">
        <div>
          <p className="eyebrow">QUICK ACCESS</p>
          <h1>Starred Files</h1>
          <p>Your important files in one convenient place.</p>
        </div>
      </div>

      <div className="recent-files-card">
        <div className="card-header">
          <div>
            <h3>
              <Star size={18} />
              Important Files
            </h3>
            <p>Files you have marked as starred.</p>
          </div>
        </div>

        <div className="toolbar">
          <div className="search-container">
            <Search size={17} />
            <input placeholder="Search starred files..." />
          </div>
        </div>

        <div className="file-table">
          <div className="file-row header-row">
            <span>Name</span>
            <span>Type</span>
            <span>Size</span>
            <span>Modified</span>
            <span></span>
          </div>

          {files.map((file) => (
            <div className="file-row" key={file.name}>
              <div className="file-name">
                <div className="file-type pdf">{file.icon}</div>

                <div>
                  <strong>{file.name}</strong>
                  <span>{file.type}</span>
                </div>
              </div>

              <span>{file.type}</span>
              <span>{file.size}</span>
              <span>{file.modified}</span>

              <button className="more-button">
                <MoreVertical size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Starred;
