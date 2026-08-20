import { HardDrive, FileText, Image, Video } from "lucide-react";

function Storage() {
  return (
    <div className="page-content">
      <div className="welcome-section">
        <div>
          <p className="eyebrow">STORAGE</p>
          <h1>Storage</h1>
          <p>Monitor and manage your CloudVault storage.</p>
        </div>
      </div>

      <div className="recent-files-card">
        <div className="storage-large">
          <div className="storage-circle large">
            <strong>68%</strong>
            <span>Used</span>
          </div>

          <div className="storage-details">
            <h2>6.8 GB of 10 GB used</h2>

            <div className="storage-bar">
              <span style={{ width: "68%" }}></span>
            </div>

            <div className="storage-labels">
              <span>6.8 GB used</span>
              <span>3.2 GB available</span>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <FileText size={22} />
          <div>
            <span>Documents</span>
            <strong>2.8 GB</strong>
          </div>
        </div>

        <div className="stat-card">
          <Image size={22} />
          <div>
            <span>Images</span>
            <strong>2.1 GB</strong>
          </div>
        </div>

        <div className="stat-card">
          <Video size={22} />
          <div>
            <span>Videos</span>
            <strong>1.4 GB</strong>
          </div>
        </div>

        <div className="stat-card">
          <HardDrive size={22} />
          <div>
            <span>Other</span>
            <strong>0.5 GB</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Storage;
