import { Search, Bell, ChevronDown } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="search-box">
        <Search size={19} />

        <input type="text" placeholder="Search files, folders..." />
      </div>

      <div className="header-actions">
        <button className="icon-button">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile">
          <div className="avatar">A</div>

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

export default Header;
