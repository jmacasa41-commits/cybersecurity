import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Specific requirement: admin / admin123
        if (username === 'admin' && password === 'admin123') {
            navigate('/dashboard');
        } else {
            setError('ACCESS DENIED: INVALID CREDENTIALS');
            // Clear error after 3 seconds
            setTimeout(() => setError(''), 3000);
        }
    };

    return (
        <div className="login-wrapper">
            <div className="cyber-bg">
                <div className="grid-overlay"></div>
                <div className="glow-container"></div>
            </div>

            <main className="login-container">
                <header className="system-header">
                    <div className="shield-container">
                        <svg viewBox="0 0 24 24" className="shield-icon">
                            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
                        </svg>
                    </div>
                    <h1 className="system-title">Behavioral Analytics</h1>
                    <p className="system-subtitle">Cybersecurity System</p>
                </header>

                <section className="login-card">
                    <div className="card-edge top"></div>
                    <div className="card-edge bottom"></div>

                    <div className="card-content">
                        <div className="auth-status">
                            <span className="status-indicator"></span>
                            <span className="status-text">Encrypted Connection Active</span>
                        </div>

                        <h2 className="form-title">Secure Admin Login</h2>

                        {error && (
                            <div className="login-error-msg">
                                <span className="error-icon">⚠️</span>
                                {error}
                            </div>
                        )}

                        <form id="loginForm" onSubmit={handleLogin}>
                            <div className="input-group">
                                <label htmlFor="username">Admin Username</label>
                                <div className="input-wrapper">
                                    <span className="input-icon">👤</span>
                                    <input
                                        type="text"
                                        id="username"
                                        placeholder="Enter identification"
                                        required
                                        spellCheck="false"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="input-group">
                                <label htmlFor="password">Security Password</label>
                                <div className="input-wrapper">
                                    <span className="input-icon">🔑</span>
                                    <input
                                        type="password"
                                        id="password"
                                        placeholder="••••••••"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            <button type="submit" className="login-btn-large-neon">
                                <span className="btn-text">INITIALIZE ACCESS</span>
                                <div className="btn-glow-effect"></div>
                            </button>
                        </form>

                        <footer className="card-footer">
                            <a href="#" className="forgot-link">Request Access Reset</a>
                            <span className="version-tag">STP-V2.4.0-SECURED</span>
                        </footer>
                    </div>
                </section>

                <div className="system-log">
                    <p>[INFO] INITIALIZING SECURE DOCKET...</p>
                    <p>[INFO] ENCRYPTION LAYER: AES-256 ACTIVE</p>
                </div>
            </main>
        </div>
    );
};

export default Login;
