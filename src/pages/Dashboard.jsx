import { useSystem } from '../context/SystemContext';

const Dashboard = () => {
    const { behavioralLogs } = useSystem();

    const getRiskScore = (activity) => {
        const act = activity?.toUpperCase() || '';
        if (act.includes('DATA_EXPORT') || act.includes('DATABASE_QUERY')) return 'HIGH';
        if (act.includes('LOGIN_FAILED') || act.includes('PASSWORD_CHANGE')) return 'MEDIUM';
        return 'LOW';
    };

    const calculateAnomalies = (logs) => {
        return logs.map(log => {
            const risk = getRiskScore(log.activity);
            const act = log.activity.toUpperCase();
            const anomalies = [];
            if (risk === 'HIGH') {
                if (act.includes('DATA_EXPORT')) anomalies.push('Large Data Export');
                else if (act.includes('DATABASE_QUERY')) anomalies.push('Suspicious Database Query');
                else anomalies.push('High Risk Anomaly');
            }
            return { ...log, riskScore: risk, anomalies };
        });
    };

    const analyzedLogs = calculateAnomalies(behavioralLogs);
    const totalLogs = analyzedLogs.length;
    const anomalyCount = analyzedLogs.filter(l => l.anomalies.length > 0).length;
    const activeAlerts = analyzedLogs.filter(l => l.riskScore === 'HIGH').length;

    return (
        <>
            <div className="cyber-bg">
                <div className="grid-overlay"></div>
            </div>

            <main className="dashboard-content">
                <div className="metrics-grid">
                    <div className="metric-card">
                        <div className="card-edge top"></div>
                        <div className="metric-header">
                            <h3 className="metric-title">TOTAL LOGS IMPORTED</h3>
                            <span className="metric-icon">📈</span>
                        </div>
                        <div className="metric-value">{totalLogs.toLocaleString()}</div>
                        <div className="metric-trend positive">{totalLogs > 0 ? 'Live stream active' : 'Awaiting data import'}</div>
                    </div>

                    <div className="metric-card warning">
                        <div className="card-edge top warning-edge"></div>
                        <div className="metric-header">
                            <h3 className="metric-title">DETECTED ANOMALIES</h3>
                            <span className="metric-icon">⚠️</span>
                        </div>
                        <div className="metric-value warning-text">{anomalyCount}</div>
                        <div className="metric-trend warning-text">High-risk behavioral flags</div>
                    </div>

                    <div className="metric-card critical">
                        <div className="card-edge top critical-edge"></div>
                        <div className="metric-header">
                            <h3 className="metric-title">ACTIVE SECURITY ALERTS</h3>
                            <span className="metric-icon">🚨</span>
                        </div>
                        <div className="metric-value critical-text">{activeAlerts}</div>
                        <div className="metric-trend critical-text">Requires immediate action</div>
                    </div>

                    <div className="metric-card outline">
                        <div className="card-edge top"></div>
                        <div className="metric-header">
                            <h3 className="metric-title">MONITORED SYSTEMS</h3>
                            <span className="metric-icon">🖥️</span>
                        </div>
                        <div className="metric-value">48</div>
                        <div className="metric-trend neutral">All nodes online</div>
                    </div>
                </div>

                <div className="activity-section">
                    <div className="activity-card threat-matrix-card">
                        <div className="card-edge top"></div>
                        <div className="card-header">
                            <h2 className="section-title">REAL-TIME BEHAVIORAL THREAT MATRIX</h2>
                            <div className="card-actions">
                                <button className="action-btn active">1H</button>
                                <button className="action-btn">24H</button>
                                <button className="action-btn">7D</button>
                            </div>
                        </div>

                        <div className="chart-container">
                            <div className="scanning-grid"></div>
                            <svg viewBox="0 0 800 240" width="100%" height="240" preserveAspectRatio="none" className="main-chart-svg">
                                <defs>
                                    <filter id="glow">
                                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                                        <feMerge>
                                            <feMergeNode in="coloredBlur" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="var(--primary-cyan)" stopOpacity="0.1" />
                                        <stop offset="100%" stopColor="var(--primary-cyan)" stopOpacity="0" />
                                    </linearGradient>
                                </defs>

                                {/* Background Grid */}
                                {[...Array(21)].map((_, i) => (
                                    <line key={`v-${i}`} x1={i * 40} y1="0" x2={i * 40} y2="240" stroke="rgba(0, 242, 255, 0.05)" strokeWidth="1" />
                                ))}
                                {[...Array(7)].map((_, i) => (
                                    <line key={`h-${i}`} x1="0" y1={i * 40} x2="800" y2={i * 40} stroke="rgba(0, 242, 255, 0.05)" strokeWidth="1" />
                                ))}

                                {/* Area Fill */}
                                {analyzedLogs.length > 0 && (
                                    <path
                                        d={`M 0 240 ${analyzedLogs.slice(-20).map((l, i) => `L ${i * (800 / Math.max(1, analyzedLogs.slice(-20).length - 1))} ${200 - (l.activity.length * 2)}`).join(' ')} L 800 240 Z`}
                                        fill="url(#areaGradient)"
                                        className="chart-area"
                                    />
                                )}

                                {/* Main Activity Path */}
                                {analyzedLogs.length > 0 && (
                                    <path
                                        d={`M 0 120 ${analyzedLogs.slice(-20).map((l, i) => `L ${i * (800 / Math.max(1, analyzedLogs.slice(-20).length - 1))} ${200 - (l.activity.length * 2)}`).join(' ')}`}
                                        fill="none"
                                        stroke="var(--primary-cyan)"
                                        strokeWidth="2.5"
                                        filter="url(#glow)"
                                        className="chart-path"
                                    />
                                )}

                                {/* Interactive Data Points */}
                                {analyzedLogs.slice(-20).map((l, i) => (
                                    <g key={i} className="data-node">
                                        <circle
                                            cx={i * (800 / Math.max(1, analyzedLogs.slice(-20).length - 1))}
                                            cy={200 - (l.activity.length * 2)}
                                            r={l.riskScore === 'HIGH' ? 6 : 4}
                                            fill={l.riskScore === 'HIGH' ? '#ff0055' : 'var(--primary-cyan)'}
                                            filter="url(#glow)"
                                            className={l.riskScore === 'HIGH' ? 'anomaly-point' : 'normal-point'}
                                        />
                                        {l.riskScore === 'HIGH' && (
                                            <circle
                                                cx={i * (800 / Math.max(1, analyzedLogs.slice(-20).length - 1))}
                                                cy={200 - (l.activity.length * 2)}
                                                r="12"
                                                fill="none"
                                                stroke="#ff0055"
                                                strokeWidth="1"
                                                className="pulse-ring"
                                            />
                                        )}
                                    </g>
                                ))}

                                {analyzedLogs.length === 0 && (
                                    <text x="400" y="120" textAnchor="middle" fill="var(--text-dim)" fontSize="14" fontStyle="italic">
                                        Waiting for behavioral telemetry data...
                                    </text>
                                )}
                            </svg>

                            <div className="chart-footer">
                                <div className="chart-info">
                                    <span className="info-label">ANALYTICS ENGINE:</span>
                                    <span className="info-value">BEHAVIORAL TREND MONITORING ACTIVE</span>
                                </div>
                                <div className="chart-legend">
                                    <div className="legend-item">
                                        <span className="legend-dot blue"></span>
                                        <span className="legend-text">NORMAL ACTIVITY</span>
                                    </div>
                                    <div className="legend-item">
                                        <span className="legend-dot red"></span>
                                        <span className="legend-text">ANOMALY DETECTED</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <style dangerouslySetInnerHTML={{
                    __html: `
                    .threat-matrix-card { 
                        border: 1px solid rgba(0, 242, 255, 0.2); 
                        box-shadow: 0 0 40px rgba(0, 242, 255, 0.05);
                        background: rgba(10, 15, 20, 0.8) !important;
                    }
                    .chart-container { 
                        position: relative; 
                        padding: 30px; 
                        background: radial-gradient(circle at center, rgba(0, 242, 255, 0.02) 0%, transparent 70%);
                        min-height: 320px;
                        overflow: hidden;
                    }
                    .scanning-grid { 
                        position: absolute; 
                        inset: 0; 
                        background: linear-gradient(rgba(0, 242, 255, 0.03) 1px, transparent 1px), 
                                    linear-gradient(90deg, rgba(0, 242, 255, 0.03) 1px, transparent 1px); 
                        background-size: 40px 40px; 
                    }
                    .main-chart-svg { position: relative; z-index: 2; overflow: visible; }
                    
                    .chart-path { 
                        stroke-dasharray: 2000; 
                        stroke-dashoffset: 2000; 
                        animation: drawPath 3s cubic-bezier(0.4, 0, 0.2, 1) forwards; 
                    }
                    .chart-area { 
                        opacity: 0; 
                        animation: fadeIn 1.5s 1s forwards; 
                    }
                    
                    @keyframes drawPath { to { stroke-dashoffset: 0; } }
                    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                    
                    .anomaly-point { animation: flicker 2s infinite; }
                    .pulse-ring { animation: pulseOut 2s infinite; opacity: 0; }
                    
                    @keyframes flicker {
                        0%, 100% { opacity: 1; filter: brightness(1.5) blur(1px); }
                        50% { opacity: 0.8; filter: brightness(1) blur(0px); }
                    }
                    @keyframes pulseOut {
                        0% { transform: scale(0.5); opacity: 0.8; }
                        100% { transform: scale(2); opacity: 0; }
                    }
                    
                    .chart-footer {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        margin-top: 25px;
                        padding: 15px 20px;
                        background: rgba(0, 242, 255, 0.03);
                        border: 1px solid rgba(0, 242, 255, 0.1);
                        border-radius: 4px;
                    }
                    .info-label { font-size: 0.6rem; color: var(--text-dim); letter-spacing: 2px; font-weight: 800; }
                    .info-value { font-size: 0.7rem; color: var(--primary-cyan); margin-left: 10px; font-weight: 700; }
                    
                    .chart-legend { display: flex; gap: 30px; }
                    .legend-item { display: flex; align-items: center; gap: 10px; }
                    .legend-dot { width: 10px; height: 10px; border-radius: 50%; }
                    .legend-dot.blue { background: var(--primary-cyan); box-shadow: 0 0 10px var(--primary-cyan); }
                    .legend-dot.red { background: #ff0055; box-shadow: 0 0 10px #ff0055; }
                    .legend-text { font-size: 0.65rem; color: #fff; font-weight: 700; letter-spacing: 1px; }
                    
                    .data-node:hover circle { r: 10; cursor: crosshair; transition: r 0.3s; }
                ` }} />
            </main>
        </>
    );
};

export default Dashboard;
