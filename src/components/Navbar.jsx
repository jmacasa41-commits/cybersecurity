import { useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    const getPageTitle = (pathname) => {
        switch (pathname) {
            case '/dashboard': return 'SYSTEM OVERVIEW';
            case '/upload-logs': return 'UPLOAD / IMPORT LOGS';
            case '/behavior-logs': return 'BEHAVIOR LOGS';
            case '/security-alerts': return 'SECURITY ALERTS';
            case '/reports': return 'SYSTEM REPORTS';
            default: return 'SOC DASHBOARD';
        }
    };

    return (
        <header className="dashboard-header">
            <div className="header-left">
                <button id="sidebarToggle" className="mobile-toggle">☰</button>
                <h1 className="page-title">{getPageTitle(location.pathname)}</h1>
            </div>
            <div className="header-right">
                <div className="system-status">
                    <span className="status-indicator live"></span>
                    <span className="status-text">LIVE MONITORING</span>
                </div>
                <div className="admin-profile">
                    <span className="admin-name">ID: SYS_ADMIN_01</span>
                    <div className="admin-avatar"></div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
