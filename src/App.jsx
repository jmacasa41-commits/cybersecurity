import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SystemProvider } from './context/SystemContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import UploadLogs from './pages/UploadLogs';
import BehaviorLogs from './pages/BehaviorLogs';
import SecurityAlerts from './pages/SecurityAlerts';
import Reports from './pages/Reports';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import './index.css';

const MainLayout = ({ children }) => {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="main-wrapper">
        <Navbar />
        {children}
      </div>
    </div>
  );
};

function App() {
  return (
    <SystemProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
          <Route path="/upload-logs" element={<MainLayout><UploadLogs /></MainLayout>} />
          <Route path="/behavior-logs" element={<MainLayout><BehaviorLogs /></MainLayout>} />
          <Route path="/security-alerts" element={<MainLayout><SecurityAlerts /></MainLayout>} />
          <Route path="/reports" element={<MainLayout><Reports /></MainLayout>} />

          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    </SystemProvider>
  );
}

export default App;
