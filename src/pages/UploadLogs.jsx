import { useState, useRef } from 'react';
import { useSystem } from '../context/SystemContext';

const UploadLogs = () => {
    const { addLogs, clearLogs } = useSystem();
    const [isDragging, setIsDragging] = useState(false);
    const [uploadStatus, setUploadStatus] = useState(null); // 'uploading', 'success', 'error', 'validated', null
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const fileInputRef = useRef(null);

    // Initial mock preview data (empty for realistic flow)
    const [previewData, setPreviewData] = useState([]);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            processFile(files[0]);
        }
    };

    const handleFileClick = () => {
        fileInputRef.current.click();
    };

    const onFileChange = (e) => {
        const files = e.target.files;
        if (files.length > 0) {
            processFile(files[0]);
        }
    };

    const processFile = (file) => {
        const validTypes = ['.csv', '.txt', '.json'];
        const extension = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();

        if (!validTypes.includes(extension)) {
            setErrorMessage(`Invalid file format: ${extension}. Use CSV, TXT, or JSON.`);
            setUploadStatus('error');
            setTimeout(() => setUploadStatus(null), 4000);
            return;
        }

        setUploadStatus('uploading');
        setErrorMessage('');
        setSuccessMessage('');

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const content = e.target.result;
                let parsedData = [];

                if (extension === '.json') {
                    const json = JSON.parse(content);
                    parsedData = Array.isArray(json) ? json : [json];
                } else {
                    // CSV or TXT
                    const lines = content.split(/\r?\n/).filter(line => line.trim() !== '');
                    parsedData = lines.map(line => {
                        const parts = line.includes(',') ? line.split(',') : line.split('\t');
                        return {
                            timestamp: parts[0]?.trim() || '',
                            username: parts[1]?.trim() || '',
                            activity: parts[2]?.trim() || '',
                            ip: parts[3]?.trim() || '',
                            device: parts[4]?.trim() || ''
                        };
                    });
                }

                // Simulate processing delay
                setTimeout(() => {
                    setPreviewData(parsedData);
                    setUploadStatus('success');
                    setTimeout(() => setUploadStatus(null), 3000);
                }, 1500);

            } catch (err) {
                setErrorMessage('Error parsing file content. Ensure format is correct.');
                setUploadStatus('error');
                setTimeout(() => setUploadStatus(null), 4000);
            }
        };
        reader.readAsText(file);
    };

    const handleRemoveAll = () => {
        setPreviewData([]);
        clearLogs(); // Synchronize removal to all pages
        setUploadStatus(null);
        setErrorMessage('');
        setSuccessMessage('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleValidateAndSend = () => {
        if (previewData.length === 0) return;

        // Validation Check
        const isValid = previewData.every(row =>
            row.timestamp && row.username && row.activity && row.ip && row.device
        );

        if (!isValid) {
            setErrorMessage('Validation Failed: Missing required fields in some rows.');
            setUploadStatus('error');
            setTimeout(() => setUploadStatus(null), 4000);
            return;
        }

        // Send to global state (Raw data, scoring happens in Behavior Logs/Alerts)
        addLogs(previewData);

        setSuccessMessage('Data validated successfully. Logs sent to Behavior Logs.');
        setUploadStatus('validated');
        setPreviewData([]); // Clear preview after successful validation/send

        setTimeout(() => {
            setUploadStatus(null);
            setSuccessMessage('');
        }, 5000);
    };

    return (
        <main className="dashboard-content">
            <div className="upload-section">
                <div className="activity-card upload-container">
                    <div className="card-edge left"></div>
                    <div className="card-header">
                        <div className="header-text-group">
                            <h2 className="section-title">IMPORT BEHAVIORAL LOGS</h2>
                            <span className="subtitle">SECURE CHANNEL V4.1 — UNIFIED INTAKE</span>
                        </div>
                    </div>

                    <div className="upload-body" style={{ padding: '30px' }}>
                        <p className="upload-text" style={{ marginBottom: '25px' }}>
                            Upload system datasets for behavioral analysis. Supported formats: <strong style={{ color: 'var(--primary-cyan)' }}>CSV, TXT, JSON</strong>
                        </p>

                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={onFileChange}
                            accept=".csv,.txt,.json"
                            style={{ display: 'none' }}
                        />

                        <div
                            className={`upload-zone ${isDragging ? 'dragging' : ''}`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={handleFileClick}
                        >
                            <div className="upload-icon">
                                {uploadStatus === 'uploading' ? '⌛' : uploadStatus === 'success' ? '✅' : uploadStatus === 'error' ? '❌' : uploadStatus === 'validated' ? '🔎' : '📁'}
                            </div>

                            <h3 className="upload-title">
                                {uploadStatus === 'uploading' ? 'Analyzing Dataset...' :
                                    uploadStatus === 'success' ? 'Import Complete' :
                                        uploadStatus === 'error' ? 'Security Violation' :
                                            uploadStatus === 'validated' ? 'Validation Complete' :
                                                'Drag & Drop Log Files Here'}
                            </h3>

                            <p className="upload-text" style={{ color: uploadStatus === 'error' ? 'var(--accent-red)' : uploadStatus === 'validated' ? 'var(--primary-cyan)' : 'inherit' }}>
                                {uploadStatus === 'uploading' ? 'Encryption sequence active' :
                                    uploadStatus === 'error' ? errorMessage :
                                        uploadStatus === 'validated' ? successMessage :
                                            'or click to browse local storage'}
                            </p>

                            {!uploadStatus && (
                                <button
                                    className="action-btn"
                                    style={{ marginTop: '20px', minWidth: '180px' }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleFileClick();
                                    }}
                                >
                                    CHOOSE FILE
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="activity-card table-container" style={{ marginTop: '30px' }}>
                    <div className="card-edge top"></div>
                    <div className="card-header">
                        <div className="header-actions">
                            <h2 className="section-title">LOG PREVIEW</h2>
                            <button
                                className="action-btn"
                                style={{
                                    borderStyle: 'dashed',
                                    padding: '6px 14px',
                                    opacity: previewData.length === 0 ? '0.3' : '1'
                                }}
                                onClick={handleRemoveAll}
                                disabled={previewData.length === 0}
                            >
                                REMOVE ALL
                            </button>
                        </div>
                        <div className="header-actions">
                            <span className="log-count-meta">{previewData.length} RECORDS STAGED</span>
                            <button className="action-btn active" onClick={handleValidateAndSend} disabled={previewData.length === 0}>VALIDATE DATA</button>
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
                                {previewData.length > 0 ? (
                                    previewData.map((row, index) => (
                                        <tr key={index}>
                                            <td style={{ color: 'var(--primary-cyan)', fontFamily: 'monospace' }}>{row.timestamp}</td>
                                            <td>{row.username}</td>
                                            <td>{row.activity}</td>
                                            <td style={{ fontFamily: 'monospace', opacity: '0.8' }}>{row.ip}</td>
                                            <td>
                                                <span className="status-badge" style={{ background: 'rgba(0, 242, 255, 0.05)', color: '#fff', border: '1px solid var(--glass-border)' }}>
                                                    {row.device}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-dim)' }}>No data available. Upload a file to preview logs.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default UploadLogs;
