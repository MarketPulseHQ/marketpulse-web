import { Bell, Search, ChevronDown } from "lucide-react";

function Topbar() {
    return (
        <header className="topbar">
            <div className="topbar-context">
                <span className="breadcrumb-muted">Workspace</span>
                <span className="breadcrumb-divider">/</span>
                <span className="breadcrumb-current">Dashboard</span>
            </div>

            <div className="topbar-actions">
                <label className="search-box">
                    <Search size={17} />

                    <input
                        type="search"
                        placeholder="Search markets, assets..."
                        aria-label="Search markets and assets"
                    />

                    <kbd>Ctrl K</kbd>
                </label>

                <button
                    type="button"
                    className="icon-button"
                    aria-label="Notifications"
                >
                    <Bell size={19} />
                    <span className="notification-dot" />
                </button>

                <button
                    type="button"
                    className="profile-button"
                    aria-label="User profile"
                >
                    <span className="profile-avatar">AK</span>

                    <span className="profile-details">
                        <span className="profile-name">My Workspace</span>
                        <span className="profile-role">Personal account</span>
                    </span>

                    <ChevronDown size={15} />
                </button>
            </div>
        </header>
    );
}

export default Topbar;