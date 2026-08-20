import {
  Share2,
  FileText,
  Image,
  FileSpreadsheet,
  Users,
  MoreVertical,
  Search,
} from "lucide-react";

function Shared() {
  const files = [
    {
      name: "Project_Report.pdf",
      type: "PDF",
      size: "2.4 MB",
      person: "John Smith",
    },
    {
      name: "Design_Final.png",
      type: "Image",
      size: "1.8 MB",
      person: "Sarah Wilson",
    },
    {
      name: "Project_Data.xlsx",
      type: "Spreadsheet",
      size: "856 KB",
      person: "Development Team",
    },
  ];

  const getIcon = (type) => {
    if (type === "PDF") return <FileText size={19} />;
    if (type === "Image") return <Image size={19} />;
    return <FileSpreadsheet size={19} />;
  };

  return (
    <div className="page-content">
      <div className="welcome-section">
        <div>
          <p className="eyebrow">COLLABORATION</p>
          <h1>Shared Files</h1>
          <p>Manage files shared with people and teams.</p>
        </div>

        <button className="primary-button">
          <Share2 size={16} />
          Share Files
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Share2 size={21} />
          </div>
          <div>
            <span>Shared Files</span>
            <strong>24</strong>
            <small>Active files</small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Users size={21} />
          </div>
          <div>
            <span>Collaborators</span>
            <strong>16</strong>
            <small>People and teams</small>
          </div>
        </div>
      </div>

      <div className="recent-files-card">
        <div className="card-header">
          <div>
            <h3>Shared With Others</h3>
            <p>Files currently shared with other users.</p>
          </div>
        </div>

        <div className="toolbar">
          <div className="search-container">
            <Search size={17} />
            <input placeholder="Search shared files..." />
          </div>
        </div>

        <div className="file-table">
          <div className="file-row header-row">
            <span>Name</span>
            <span>Shared With</span>
            <span>Size</span>
            <span>Access</span>
            <span></span>
          </div>

          {files.map((file) => (
            <div className="file-row" key={file.name}>
              <div className="file-name">
                <div className="file-type pdf">{getIcon(file.type)}</div>

                <div>
                  <strong>{file.name}</strong>
                  <span>{file.type}</span>
                </div>
              </div>

              <span>{file.person}</span>
              <span>{file.size}</span>

              <span className="status-badge">Can view</span>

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

export default Shared;
