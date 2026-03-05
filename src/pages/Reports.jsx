import { useState, useEffect, useRef } from 'react';
import { useSystem } from '../context/SystemContext';

const Reports = () => {
    const { behavioralLogs } = useSystem();
    const [generatedReports, setGeneratedReports] = useState([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [activeReport, setActiveReport] = useState(null);
    const previewRef = useRef(null);

    // Sync generated reports with behavioral logs
    useEffect(() => {
        if (behavioralLogs.length === 0) {
            setGeneratedReports([]);
        }
    }, [behavioralLogs]);

    const getRiskScore = (activity) => {
        const act = activity?.toUpperCase() || '';
        if (act.includes('DATA_EXPORT') || act.includes('DATABASE_QUERY')) return 'HIGH';
        if (act.includes('LOGIN_FAILED') || act.includes('PASSWORD_CHANGE')) return 'MEDIUM';
        if (act.includes('LOGIN_SUCCESS') || act.includes('FILE_ACCESS') || act.includes('EMAIL_SENT')) return 'LOW';
        return 'LOW';
    };

    const getAnomalyReason = (activity, risk) => {
        const act = activity.toUpperCase();
        if (risk === 'HIGH') {
            if (act.includes('DATA_EXPORT')) return 'Unusual data exfiltration attempt from high-clearance terminal.';
            if (act.includes('DATABASE_QUERY')) return 'Unusual database access from admin terminal.';
            return 'Significant behavioral deviation detected.';
        }
        if (risk === 'MEDIUM') {
            if (act.includes('LOGIN_FAILED')) return 'Sequential authentication failures detected.';
            if (act.includes('PASSWORD_CHANGE')) return 'Suspicious account credential modification.';
            return 'Moderate behavioral anomaly detected.';
        }
        return 'N/A';
    };

    const calculateAnomalies = (logs) => {
        return logs.map(log => {
            const anomalies = [];
            const risk = getRiskScore(log.activity);
            const act = log.activity.toUpperCase();
            if (risk === 'HIGH') {
                if (act.includes('DATA_EXPORT')) anomalies.push('Large Data Export');
                else if (act.includes('DATABASE_QUERY')) anomalies.push('Suspicious Database Query');
                else anomalies.push('High Risk Anomaly');
            }
            return { ...log, calculatedRisk: risk, anomalies: anomalies };
        });
    };

    const analyzedLogs = calculateAnomalies(behavioralLogs);
    const totalLogs = analyzedLogs.length;
    const detectedAnomaliesCount = analyzedLogs.filter(log => log.anomalies.length > 0).length;
    const highRiskCount = analyzedLogs.filter(log => log.calculatedRisk === 'HIGH').length;
    const mediumRiskCount = analyzedLogs.filter(log => log.calculatedRisk === 'MEDIUM').length;
    const lowRiskCount = analyzedLogs.filter(log => log.calculatedRisk === 'LOW').length;

    const activeAlertsCountValue = (logs) => {
        return logs.filter(log => log.calculatedRisk === 'HIGH').length;
    };

    const handleGenerate = () => {
        if (totalLogs === 0) {
            alert("No system data available. Please import logs first.");
            return;
        }

        setIsGenerating(true);

        setTimeout(() => {
            const today = new Date().toISOString().split('T')[0];
            const reportId = `RPT-${String(generatedReports.length + 1).padStart(3, '0')}`;

            // 1. User Activity Summary Mapping
            const activitySummaryStr = `username - activity\n${analyzedLogs.map(log => `${log.username} - ${log.activity}`).join('\n')}`;

            // 2. Detected Anomalies Feed
            const anomalyFeed = analyzedLogs
                .filter(log => log.calculatedRisk !== 'LOW')
                .map(log => ({
                    user: log.username,
                    activity: log.activity,
                    risk: log.calculatedRisk,
                    reason: getAnomalyReason(log.activity, log.calculatedRisk)
                }));

            // 3. Security Alerts Journal
            const alertFeed = analyzedLogs
                .filter(log => log.calculatedRisk === 'HIGH')
                .map((log, index) => ({
                    id: `ALT-${String(index + 1).padStart(3, '0')}`,
                    user: log.username,
                    type: log.anomalies.length > 0 ? log.anomalies.join(' & ') : 'High Severity Threat',
                    severity: 'CRITICAL'
                }));

            // 4. System Recommendations
            const recommendations = [
                "Monitor suspicious user accounts",
                "Enable stronger authentication monitoring"
            ];
            if (highRiskCount > 0) recommendations.push("Review abnormal database access");
            if (mediumRiskCount > 0) recommendations.push("Investigate repeated login failures");
            recommendations.push("Conduct periodic log integrity verification");

            // Build Structured Report Content
            const reportContent = `BEHAVIORAL ANALYTICS CYBERSECURITY REPORT
-----------------------------------------

Report ID: ${reportId}
Generated Date: ${today}

-----------------------------------------
SYSTEM SUMMARY
-----------------------------------------

Total Logs Processed: ${totalLogs}
Detected Anomalies: ${detectedAnomaliesCount}
Active Security Alerts: ${alertFeed.length}

-----------------------------------------
RISK DISTRIBUTION
-----------------------------------------

LOW RISK: ${lowRiskCount}
MEDIUM RISK: ${mediumRiskCount}
HIGH RISK: ${highRiskCount}

-----------------------------------------
USER ACTIVITY SUMMARY
-----------------------------------------

${activitySummaryStr}

-----------------------------------------
DETECTED ANOMALIES
-----------------------------------------

${anomalyFeed.length > 0 ? anomalyFeed.map(anom => `${anom.user}
Activity: ${anom.activity}
Risk Level: ${anom.risk}
Reason: ${anom.reason}`).join('\n\n') : 'No significant behavioral anomalies detected.'}

-----------------------------------------
SECURITY ALERTS GENERATED
-----------------------------------------

${alertFeed.length > 0 ? alertFeed.map(alt => `Alert ID: ${alt.id}
User: ${alt.user}
Threat Type: ${alt.type}
Severity: ${alt.severity}`).join('\n\n') : 'No security alerts generated.'}

-----------------------------------------
SYSTEM RECOMMENDATION
-----------------------------------------

${recommendations.map(rec => `- ${rec}`).join('\n')}

-----------------------------------------
END OF REPORT
-----------------------------------------
`;

            const newReport = {
                id: reportId,
                title: `Behavioral Analytics Security Audit - ${today}`,
                by: 'THREAT_AI',
                date: today,
                status: 'Ready',
                content: reportContent
            };

            setGeneratedReports(prev => [newReport, ...prev]);
            setActiveReport(newReport);
            setIsGenerating(false);

            // Auto-scroll to preview
            setTimeout(() => {
                previewRef.current?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }, 1200);
    };

    const handleDownload = (report) => {
        const element = document.createElement("a");
        const file = new Blob([report.content], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `${report.id}_Security_Report.txt`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    return (
        <main className="dashboard-content reports-dashboard">
            {/* 1. Analytics Overview */}
            <div className="log-stats-row analytics-overview">
                <div className="log-stat-chip main-metric">
                    <div className="metric-icon">📊</div>
                    <div className="metric-info">
                        <span className="chip-label">TOTAL LOGS</span>
                        <span className="chip-value">{totalLogs.toLocaleString()}</span>
                    </div>
                </div>
                <div className="log-stat-chip critical main-metric">
                    <div className="metric-icon">⚠️</div>
                    <div className="metric-info">
                        <span className="chip-label">ANOMALIES</span>
                        <span className="chip-value">{detectedAnomaliesCount}</span>
                    </div>
                </div>
                <div className="log-stat-chip warning main-metric">
                    <div className="metric-icon">🚨</div>
                    <div className="metric-info">
                        <span className="chip-label">ALERTS</span>
                        <span className="chip-value">{activeAlertsCountValue(analyzedLogs)}</span>
                    </div>
                </div>
                <div className="log-stat-chip positive main-metric">
                    <div className="metric-icon">🛡️</div>
                    <div className="metric-info">
                        <span className="chip-label">HIGH RISK</span>
                        <span className="chip-value">{highRiskCount}</span>
                    </div>
                </div>
            </div>

            {/* Main Section - Single Reports Table */}
            <div className="activity-card table-container logs-table-container expanded-reports-panel">
                <div className="card-edge top"></div>
                <div className="card-header" style={{ marginBottom: '20px' }}>
                    <div className="header-text-group">
                        <h2 className="section-title">SYSTEM GENERATED REPORTS</h2>
                        <span className="subtitle">AUTOMATED COMPLIANCE & INCIDENT DOCUMENTATION</span>
                    </div>
                    <div className="header-actions-group">
                        <span className="record-count">{generatedReports.length} Reports Archived</span>
                        <button
                            className={`action-btn ${isGenerating ? 'processing' : ''}`}
                            onClick={handleGenerate}
                            disabled={isGenerating}
                            style={{ padding: '12px 24px', fontSize: '0.9rem' }}
                        >
                            {isGenerating ? '⌛ ANALYZING...' : '⚡ GENERATE REPORT'}
                        </button>
                    </div>
                </div>
                <div className="table-scroll-wrapper" style={{ marginTop: '10px' }}>
                    <table className="data-table reports-table">
                        <thead>
                            <tr>
                                <th style={{ paddingLeft: '20px' }}>REPORT ID</th>
                                <th>REPORT TITLE</th>
                                <th>GENERATED BY</th>
                                <th>DATE</th>
                                <th>STATUS</th>
                                <th style={{ textAlign: 'right', paddingRight: '20px' }}>ACTION</th>
                            </tr>
                        </thead>
                        <tbody>
                            {generatedReports.length > 0 ? (
                                generatedReports.map((rpt) => (
                                    <tr key={rpt.id} className="report-row">
                                        <td style={{ fontFamily: 'monospace', color: 'var(--primary-cyan)', paddingLeft: '20px' }}>{rpt.id}</td>
                                        <td style={{ fontWeight: '600', letterSpacing: '0.5px' }}>{rpt.title}</td>
                                        <td style={{ opacity: 0.8, color: 'var(--secondary-blue)' }}>{rpt.by}</td>
                                        <td style={{ fontFamily: 'monospace' }}>{rpt.date}</td>
                                        <td>
                                            <span className={`status-badge ${rpt.status === 'Ready' ? 'RESOLVED' : 'INVESTIGATING'}`}>
                                                {rpt.status}
                                            </span>
                                        </td>
                                        <td style={{ textAlign: 'right', paddingRight: '20px' }}>
                                            <button
                                                className="action-btn download-btn"
                                                onClick={() => handleDownload(rpt)}
                                            >
                                                📥 DOWNLOAD
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '150px', color: 'var(--text-dim)', fontSize: '1.2rem' }}>
                                        {totalLogs > 0
                                            ? "System telemetry analyzed. Click 'Generate Report' to initialize a new security audit row."
                                            : "No system data detected. Please import logs to activate the reporting repository."}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 3. Report Preview Section */}
            {activeReport && (
                <div className="activity-card table-container report-preview-panel" ref={previewRef}>
                    <div className="card-edge top"></div>
                    <div className="card-header" style={{ marginBottom: '30px', borderBottom: '1px solid rgba(0, 242, 255, 0.1)', paddingBottom: '20px' }}>
                        <div className="header-text-group">
                            <h2 className="section-title">REPORT PREVIEW</h2>
                            <span className="subtitle">LIVE SECURITY AUDIT DATA VIRTUALIZATION</span>
                        </div>
                        <button className="action-btn download-btn" onClick={() => handleDownload(activeReport)}>
                            📥 DOWNLOAD FULL PDF
                        </button>
                    </div>

                    <div className="preview-content-grid">
                        <pre className="raw-report-display">
                            {activeReport.content}
                        </pre>
                    </div>
                </div>
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
                .reports-dashboard {
                    display: flex;
                    flex-direction: column;
                    min-height: 100%;
                }
                .expanded-reports-panel {
                    flex-grow: 1;
                    margin-bottom: 20px;
                    display: flex;
                    flex-direction: column;
                    min-height: 60vh;
                }
                .reports-table { border-collapse: separate; border-spacing: 0 10px; width: 100%; }
                .report-row { background: rgba(255, 255, 255, 0.02); transition: all 0.3s ease; cursor: default; }
                .report-row:hover { background: rgba(0, 242, 255, 0.05) !important; transform: translateX(8px); }
                .report-row td { padding-top: 20px; padding-bottom: 20px; border-top: 1px solid rgba(0, 242, 255, 0.08); border-bottom: 1px solid rgba(0, 242, 255, 0.08); }
                .report-row td:first-child { border-left: 2px solid var(--primary-cyan); border-radius: 4px 0 0 4px; }
                .report-row td:last-child { border-right: 1px solid rgba(0, 242, 255, 0.05); border-radius: 0 4px 4px 0; }
                
                .download-btn { background: transparent; border: 1px solid var(--secondary-blue); color: var(--primary-cyan); font-weight: 700; letter-spacing: 1px; }
                .download-btn:hover { background: var(--primary-cyan); color: #000; box-shadow: 0 0 20px var(--primary-cyan); }
                
                .main-metric {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    padding: 25px !important;
                    background: rgba(10, 15, 25, 0.6) !important;
                    border: 1px solid rgba(0, 242, 255, 0.1) !important;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.3);
                }
                .metric-icon { font-size: 2.2rem; opacity: 0.9; }
                .metric-info { display: flex; flex-direction: column; gap: 4px; }
                .chip-label { font-size: 0.7rem; letter-spacing: 2px; font-weight: 800; color: var(--text-dim); }
                .chip-value { font-size: 2rem; font-weight: 900; color: #fff; line-height: 1; }

                .table-scroll-wrapper {
                    flex-grow: 1;
                    overflow-y: auto;
                    padding-right: 5px;
                }
                .table-scroll-wrapper::-webkit-scrollbar { width: 5px; }
                .table-scroll-wrapper::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); }
                .table-scroll-wrapper::-webkit-scrollbar-thumb { background: var(--secondary-blue); border-radius: 10px; }

                .report-preview-panel {
                    margin-top: 30px;
                    padding: 40px;
                    background: rgba(10, 15, 25, 0.8) !important;
                    border: 1px solid rgba(0, 242, 255, 0.15) !important;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.5);
                    animation: fadeIn 0.5s ease-out;
                }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .raw-report-display {
                    background: rgba(0, 0, 0, 0.3);
                    padding: 30px;
                    border-radius: 8px;
                    border: 1px solid rgba(0, 242, 255, 0.05);
                    color: var(--primary-cyan);
                    font-family: 'Courier New', Courier, monospace;
                    font-size: 1rem;
                    line-height: 1.6;
                    white-space: pre-wrap;
                    max-height: 800px;
                    overflow-y: auto;
                    letter-spacing: 0.5px;
                }

                .raw-report-display::-webkit-scrollbar { width: 5px; }
                .raw-report-display::-webkit-scrollbar-thumb { background: var(--secondary-blue); border-radius: 10px; }
            ` }} />
        </main>
    );
};

export default Reports;
