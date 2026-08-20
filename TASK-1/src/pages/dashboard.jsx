import {
  HardDrive,
  Files,
  Upload,
  FolderOpen,
  Image,
  FileText,
  Video,
  Activity,
} from "lucide-react";

function Dashboard() {
  return (
    <div className="page-content">
      <div className="welcome-section">
        <div>
          <p className="eyebrow">CLOUD STORAGE</p>

          <h1>Welcome to CloudVault</h1>

          <p>Manage, organize and protect your files in one place.</p>
        </div>

        <button className="primary-button">
          <Upload size={16} />
          Upload Files
        </button>
      </div>

      {/* STATISTICS */}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <HardDrive size={20} />
          </div>

          <div>
            <span>Storage Used</span>
            <strong>6.8 GB</strong>
            <small>of 10 GB</small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Files size={20} />
          </div>

          <div>
            <span>Total Files</span>
            <strong>128</strong>
            <small>+12 this month</small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <FolderOpen size={20} />
          </div>

          <div>
            <span>Folders</span>
            <strong>24</strong>
            <small>Organized</small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Activity size={20} />
          </div>

          <div>
            <span>Activity</span>
            <strong>+18%</strong>
            <small>This week</small>
          </div>
        </div>
      </div>

      {/* MAIN GRID */}

      <div className="dashboard-grid">
        {/* STORAGE */}

        <div className="recent-files-card">
          <div className="card-header">
            <div>
              <h3>Storage Overview</h3>
              <p>Your CloudVault storage usage</p>
            </div>
          </div>

          <div className="storage-overview">
            <div className="storage-circle">
              <strong>68%</strong>
              <span>USED</span>
            </div>

            <div className="storage-details">
              <h2>6.8 GB / 10 GB</h2>

              <div className="storage-bar">
                <span style={{ width: "68%" }}></span>
              </div>

              <div className="storage-labels">
                <span>6.8 GB used</span>
                <span>3.2 GB available</span>
              </div>

              <div className="storage-breakdown">
                <p>
                  <span className="dot documents"></span>
                  Documents
                  <strong>2.4 GB</strong>
                </p>

                <p>
                  <span className="dot images"></span>
                  Images
                  <strong>1.8 GB</strong>
                </p>

                <p>
                  <span className="dot videos"></span>
                  Videos
                  <strong>1.6 GB</strong>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RECENT ACTIVITY */}

        <div className="recent-files-card">
          <div className="card-header">
            <div>
              <h3>Recent Activity</h3>
              <p>Latest file activity</p>
            </div>

            <button className="text-button">View all →</button>
          </div>

          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">
                <Upload size={16} />
              </div>

              <div>
                <strong>Project_Report.pdf</strong>
                <span>Uploaded 10 minutes ago</span>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-icon">
                <Image size={16} />
              </div>

              <div>
                <strong>Dashboard.png</strong>
                <span>Updated yesterday</span>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-icon">
                <FileText size={16} />
              </div>

              <div>
                <strong>Project_Document.docx</strong>
                <span>Uploaded 2 days ago</span>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-icon">
                <Video size={16} />
              </div>

              <div>
                <strong>Presentation.mp4</strong>
                <span>Uploaded 3 days ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
