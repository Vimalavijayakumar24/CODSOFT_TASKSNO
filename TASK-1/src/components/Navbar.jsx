import { Search, Bell, ChevronDown } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div className="search-container">
        <Search size={19} />

        <input type="text" placeholder="Search files, folders..." />

        <span className="search-shortcut">⌘ K</span>
      </div>

      <div className="navbar-actions">
        <button className="icon-button">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile">
          <div className="profile-avatar">AM</div>

          <div className="profile-info">
            <strong>Alex Morgan</strong>
            <span>Administrator</span>
          </div>

          <ChevronDown size={17} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
