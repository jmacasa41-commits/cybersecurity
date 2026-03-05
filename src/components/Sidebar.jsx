import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    return (
        <aside className="sidebar" id="sidebar">
            <div className="sidebar-header">
                <div className="shield-container small">
                    <svg viewBox="0 0 24 24" className="shield-icon">
                        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
                    </svg>
                </div>
                <h2 className="sidebar-title">ADMIN</h2>
            </div>

            <nav className="sidebar-nav">
                <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span className="nav-icon">📊</span>
                    <span className="nav-text">Dashboard</span>
                </NavLink>
                <NavLink to="/upload-logs" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span className="nav-icon">📤</span>
                    <span className="nav-text">Upload / Import Logs</span>
                </NavLink>
                <NavLink to="/behavior-logs" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span className="nav-icon">👁️</span>
                    <span className="nav-text">Behavior Logs</span>
                </NavLink>
                <NavLink to="/security-alerts" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span className="nav-icon">🚨</span>
                    <span className="nav-text">Security Alerts</span>
                </NavLink>
                <NavLink to="/reports" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span className="nav-icon">📄</span>
                    <span className="nav-text">Reports</span>
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <NavLink to="/login" className="nav-item logout">
                    <span className="nav-icon">🚪</span>
                    <span className="nav-text">Logout System</span>
                </NavLink>
            </div>
        </aside>
    );
};

export default Sidebar;
