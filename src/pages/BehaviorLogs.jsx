import { useState } from 'react';
import { useSystem } from '../context/SystemContext';

const BehaviorLogs = () => {
    const { behavioralLogs } = useSystem();
    const [searchTerm, setSearchTerm] = useState('');

    const handleClearSearch = () => {
        setSearchTerm('');
    };

    // Filter logs based on search term (raw activity only)
    const filteredLogs = behavioralLogs.filter(log => {
        const query = searchTerm.toLowerCase();
        return (
            log.username.toLowerCase().includes(query) ||
            log.activity.toLowerCase().includes(query) ||
            log.ip.toLowerCase().includes(query)
        );
    });

    // Calculate raw monitoring metrics
    const totalEntries = filteredLogs.length;
    const uniqueUsers = [...new Set(filteredLogs.map(log => log.username))].length;
    const uniqueIPs = [...new Set(filteredLogs.map(log => log.ip))].length;

    return (
        <main className="dashboard-content">
            <div className="behavior-header-row">
                <div className="metrics-side">
                    <div className="log-stat-chip soc-metric-card">
                        <div className="card-accent"></div>
                        <div className="chip-content">
                            <span className="chip-label">TOTAL ACTIVITIES</span>
                            <span className="chip-value large">{totalEntries.toLocaleString()}</span>
                            <span className="chip-subtitle">Imported Behavior Logs</span>
                        </div>
                    </div>
                    <div className="log-stat-chip soc-metric-card monitoring">
                        <div className="card-accent monitoring"></div>
                        <div className="chip-content">
                            <span className="chip-label">MONITORING STATUS</span>
                            <span className="chip-value large active-val">ACTIVE</span>
                            <span className="chip-subtitle live-indicator">

                            </span>
                        </div>
                    </div>
                </div>

                <div className="search-side">
                    <div className="filter-group search-group horizontal-search">
                        <label className="filter-label">🔍 REPOSITORY SEARCH</label>
                        <div className="filter-input-wrapper">
                            <input
                                type="text"
                                className="filter-input"
                                placeholder="Search by username, activity, or IP repository..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            {searchTerm && (
                                <button
                                    className="clear-search-btn"
                                    onClick={handleClearSearch}
                                >
                                    ×
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="activity-card table-container logs-table-container">
                <div className="card-edge top"></div>
                <div className="card-header">
                    <div className="header-text-group">
                        <h2 className="section-title">RAW SYSTEM ACTIVITY FEED</h2>
                        <span className="subtitle">REAL-TIME TELEMETRY MONITORING LAYER</span>
                    </div>
                    <div className="header-actions-group">
                        <div className="log-counter-badge">
                            <span className="counter-label">TOTAL EVENTS:</span>
                            <span className="counter-value">{totalEntries}</span>
                        </div>
                        <button className="action-btn">⬇ DOWNLOAD RAW DATA</button>
                    </div>
                </div>

                <div className="table-scroll-wrapper">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>TIMESTAMP</th>
                                <th>USERNAME</th>
                                <th>ACTIVITY</th>
                                <th>IP ADDRESS</th>
                                <th>DEVICE</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredLogs.length > 0 ? (
                                filteredLogs.map((log, index) => (
                                    <tr key={index}>
                                        <td style={{ fontFamily: 'monospace', opacity: 0.8 }}>{log.timestamp}</td>
                                        <td style={{ color: 'var(--primary-cyan)', fontWeight: '500' }}>{log.username}</td>
                                        <td style={{ fontWeight: '400' }}>{log.activity}</td>
                                        <td style={{ fontFamily: 'monospace', opacity: '0.8' }}>{log.ip}</td>
                                        <td>
                                            <span className="status-badge" style={{ background: 'rgba(255, 255, 255, 0.05)', color: '#fff', border: '1px solid var(--glass-border)', fontSize: '0.75rem' }}>
                                                {log.device}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" style={{ textAlign: 'center', padding: '60px', color: 'var(--text-dim)', fontSize: '1rem' }}>
                                        {searchTerm ? `No activity records match "${searchTerm}"` : "No activity logs available. Please import telemetry data."}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
                .behavior-header-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: stretch;
                    gap: 30px;
                    margin-bottom: 40px;
                    padding-top: 10px;
                }
                .metrics-side { 
                    display: flex; 
                    gap: 25px; 
                    flex-grow: 1;
                }
                .soc-metric-card {
                    flex: 1;
                    max-width: 420px;
                    background: rgba(10, 15, 25, 0.6) !important;
                    border: 1px solid rgba(255, 255, 255, 0.05) !important;
                    border-radius: 4px;
                    padding: 25px 30px !important;
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    min-height: 140px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.3);
                }
                .card-accent {
                    position: absolute;
                    left: 0;
                    top: 15%;
                    bottom: 15%;
                    width: 3px;
                    background: var(--primary-cyan);
                    box-shadow: 0 0 10px var(--primary-cyan);
                    border-radius: 0 2px 2px 0;
                }
                .card-accent.monitoring {
                    background: #00ff88;
                    box-shadow: 0 0 10px #00ff88;
                }
                
                .chip-content { 
                    display: flex; 
                    flex-direction: column; 
                    gap: 12px;
                    height: 100%;
                }
                .chip-label {
                    font-size: 0.65rem;
                    color: var(--text-dim);
                    letter-spacing: 2px;
                    font-weight: 800;
                    text-transform: uppercase;
                }
                .chip-value.large { 
                    font-size: 2.8rem !important; 
                    font-weight: 900 !important; 
                    line-height: 1;
                    margin: 2px 0;
                }
                .chip-subtitle {
                    font-size: 0.75rem;
                    color: rgba(255,255,255,0.4);
                    font-weight: 500;
                }
                
                .search-side { width: 450px; display: flex; align-items: flex-end; }
                .horizontal-search { width: 100%; }
                .horizontal-search .filter-input { 
                    height: 55px; 
                    background: rgba(0, 242, 255, 0.02); 
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    border-radius: 4px;
                    padding: 0 45px 0 20px;
                    color: #fff;
                    font-weight: 500;
                }
                .horizontal-search .filter-label { 
                    margin-bottom: 12px; 
                    font-size: 0.65rem; 
                    letter-spacing: 2px;
                    display: block;
                    font-weight: 800;
                }

                .active-val { color: #fff !important; text-shadow: 0 0 15px rgba(0, 242, 255, 0.3); }
                .live-indicator { 
                    color: #00ff88 !important; 
                    font-weight: 700;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .chip-value { font-size: 2.5rem !important; font-weight: 800 !important; color: #fff !important; }
                .active-val { color: var(--primary-cyan) !important; text-shadow: 0 0 10px rgba(0, 242, 255, 0.5); }
                .chip-subtitle { font-size: 0.7rem; color: var(--text-dim); letter-spacing: 1px; text-transform: uppercase; }
                
                .live-indicator { 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    gap: 8px; 
                    color: #00ff88 !important; 
                    font-weight: bold;
                }
                .pulse-dot {
                    width: 7px;
                    height: 7px;
                    background: #00ff88;
                    border-radius: 50%;
                    box-shadow: 0 0 10px #00ff88;
                    animation: pulse 1.5s infinite;
                }
                @keyframes pulse {
                    0% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.5; transform: scale(1.2); }
                    100% { opacity: 1; transform: scale(1); }
                }
            ` }} />
        </main>
    );
};

export default BehaviorLogs;
