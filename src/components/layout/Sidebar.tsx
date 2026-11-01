import {
    Activity,
    BrainCircuit,
    GraduationCap,
    LayoutDashboard,
    Settings,
    Wallet,
} from "lucide-react";

const navigationItems = [
    { label: "Dashboard", icon: LayoutDashboard, active: true },
    { label: "Markets", icon: Activity, active: false },
    { label: "Portfolio", icon: Wallet, active: false },
    { label: "AI Assistant", icon: BrainCircuit, active: false },
    { label: "Learning Centre", icon: GraduationCap, active: false },
];

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <div className="brand-icon">M</div>

                <div className="brand-copy">
                    <span className="brand-name">MarketPulse</span>
                    <span className="brand-caption">FINANCIAL INTELLIGENCE</span>
                </div>
            </div>

            <div className="sidebar-section-label">WORKSPACE</div>

            <nav className="sidebar-navigation" aria-label="Main navigation">
                {navigationItems.map(({ label, icon: Icon, active }) => (
                    <button
                        key={label}
                        type="button"
                        className={`nav-item${active ? " active" : ""}`}
                        aria-current={active ? "page" : undefined}
                    >
                        <Icon size={18} strokeWidth={1.8} />
                        <span>{label}</span>
                    </button>
                ))}
            </nav>

            <div className="sidebar-bottom">
                <button type="button" className="nav-item">
                    <Settings size={18} strokeWidth={1.8} />
                    <span>Settings</span>
                </button>

                <div className="sidebar-status">
                    <span className="status-dot" />
                    <span>Workspace ready</span>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;