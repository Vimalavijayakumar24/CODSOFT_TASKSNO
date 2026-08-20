import {
  LayoutDashboard,
  Files,
  Star,
  Share2,
  Trash2,
  HardDrive,
  Settings,
  HelpCircle,
  Cloud,
} from "lucide-react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "My Files", icon: Files, path: "/files" },
    { name: "Starred", icon: Star, path: "/starred" },
    { name: "Shared", icon: Share2, path: "/shared" },
    { name: "Trash", icon: Trash2, path: "/trash" },
  ];

  const managementItems = [
    { name: "Storage", icon: HardDrive, path: "/storage" },
    { name: "Settings", icon: Settings, path: "/settings" },
    { name: "Help & Support", icon: HelpCircle, path: "/help" },
  ];

  return (
    <aside className="sidebar">
      <div className="logo-section">
        <div className="logo-icon">
          <Cloud size={24} />
        </div>

        <div>
          <h2>CloudVault</h2>
          <span>Cloud Storage</span>
        </div>
      </div>

      <div className="sidebar-section">
        <p className="section-title">MAIN</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="sidebar-section">
        <p className="section-title">MANAGEMENT</p>

        {managementItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="storage-mini-card">
        <div className="storage-mini-header">
          <span>Storage</span>
          <HardDrive size={17} />
        </div>

        <strong>6.8 GB / 10 GB</strong>

        <div className="storage-progress">
          <div className="storage-progress-fill"></div>
        </div>

        <small>68% used</small>
      </div>

      <div className="sidebar-user">
        <div className="avatar">AM</div>

        <div>
          <strong>Alex Morgan</strong>
          <span>Free Plan</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
