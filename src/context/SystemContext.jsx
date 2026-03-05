import { createContext, useState, useContext } from 'react';

const SystemContext = createContext();

export const SystemProvider = ({ children }) => {
    const [behavioralLogs, setBehavioralLogs] = useState([]);

    const addLogs = (newLogs) => {
        setBehavioralLogs(prevLogs => [...newLogs, ...prevLogs]);
    };

    const clearLogs = () => {
        setBehavioralLogs([]);
    };

    return (
        <SystemContext.Provider value={{ behavioralLogs, addLogs, clearLogs }}>
            {children}
        </SystemContext.Provider>
    );
};

export const useSystem = () => {
    const context = useContext(SystemContext);
    if (!context) {
        throw new Error('useSystem must be used within a SystemProvider');
    }
    return context;
};
