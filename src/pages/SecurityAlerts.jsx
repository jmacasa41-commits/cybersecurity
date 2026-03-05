import { useSystem } from '../context/SystemContext';

const SecurityAlerts = () => {
    const { behavioralLogs } = useSystem();

    const getRiskScore = (activity) => {
        const act = activity?.toUpperCase() || '';
        if (act.includes('DATA_EXPORT') || act.includes('DATABASE_QUERY')) return 'HIGH';
        if (act.includes('LOGIN_FAILED') || act.includes('PASSWORD_CHANGE')) return 'MEDIUM';
        if (act.includes('LOGIN_SUCCESS') || act.includes('FILE_ACCESS') || act.includes('EMAIL_SENT')) return 'LOW';
        return 'LOW';
    };

    const calculateThreats = (logs) => {
        const threats = [];
        logs.forEach(log => {
            const risk = getRiskScore(log.activity);
            const act = log.activity.toUpperCase();

            if (risk === 'HIGH' || risk === 'MEDIUM') {
                let detectionType = 'Anomaly Detected';
                if (act.includes('DATA_EXPORT')) detectionType = 'Large Data Export';
                else if (act.includes('DATABASE_QUERY')) detectionType = 'Suspicious Database Query';
                else if (act.includes('LOGIN_FAILED')) detectionType = 'Multiple Failed Logins';
                else if (act.includes('PASSWORD_CHANGE')) detectionType = 'Account Modification';

                threats.push({
                    id: `THR-${String(threats.length + 1).padStart(3, '0')}`,
                    username: log.username,
                    detection: detectionType,
                    risk: risk,
                    timestamp: log.timestamp,
                    status: risk === 'HIGH' ? 'ALERT' : 'SUSPICIOUS'
                });
            }
        });
        return threats;
    };

    const activeThreats = calculateThreats(behavioralLogs);
    const criticalCount = activeThreats.filter(t => t.risk === 'HIGH').length;
    const suspiciousCount = activeThreats.filter(t => t.risk === 'MEDIUM').length;

    return (
        <main className="dashboard-content">
            <div className="log-stats-row">
                <div className="log-stat-chip critical">
                    <span className="chip-label">CRITICAL ALERTS</span>
                    <span className="chip-value">{criticalCount}</span>
                </div>
                <div className="log-stat-chip warning">
                    <span className="chip-label">SUSPICIOUS ACTIVITIES</span>
                    <span className="chip-value">{suspiciousCount}</span>
                </div>
                <div className="log-stat-chip">
                    <span className="chip-label">TOTAL DETECTIONS</span>
                    <span className="chip-value">{activeThreats.length}</span>
                </div>
                <div className="log-stat-chip positive">
                    <span className="chip-label">THREAT LEVEL</span>
                    <span className="chip-value">{criticalCount > 0 ? 'HIGH' : suspiciousCount > 0 ? 'ELEVATED' : 'LOW'}</span>
                </div>
            </div>

            <div className="activity-card table-container logs-table-container">
                <div className="card-edge top"></div>
                <div className="card-header">
                    <div className="header-text-group">
                        <h2 className="section-title">SECURITY ANALYSIS & THREAT DETECTION</h2>
                        <span className="subtitle">CENTRALIZED BEHAVIORAL INTELLIGENCE LAYER</span>
                    </div>
                    <span className="record-count">{activeThreats.length} Threats Analyzed</span>
                </div>
                <div className="table-scroll-wrapper">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>THREAT ID</th>
                                <th>USERNAME</th>
                                <th>ANALYSIS / DETECTION</th>
                                <th>RISK LEVEL</th>
                                <th>TIMESTAMP</th>
                                <th>STATUS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {activeThreats.length > 0 ? (
                                activeThreats.map((threat) => (
                                    <tr key={threat.id} style={{ background: threat.risk === 'HIGH' ? 'rgba(255, 0, 60, 0.02)' : 'transparent' }}>
                                        <td style={{ fontFamily: 'monospace', color: 'var(--primary-cyan)' }}>{threat.id}</td>
                                        <td style={{ fontWeight: '500' }}>{threat.username}</td>
                                        <td>{threat.detection}</td>
                                        <td>
                                            <span className={`status-badge risk-${threat.risk.toLowerCase()}`}>
                                                {threat.risk}
                                            </span>
                                        </td>
                                        <td style={{ fontFamily: 'monospace', opacity: 0.8 }}>{threat.timestamp}</td>
                                        <td>
                                            <span className={`status-badge ${threat.risk === 'HIGH' ? 'risk-high' : 'risk-medium'}`}>
                                                {threat.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '60px', color: 'var(--text-dim)', fontSize: '1rem' }}>
                                        No behavioral threats or anomalies detected in the current telemetry.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    );
};

export default SecurityAlerts;
