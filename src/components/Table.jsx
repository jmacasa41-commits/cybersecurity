const Table = ({ title, columns, data, variant = 'default' }) => {
    return (
        <div className={`activity-card ${variant}`}>
            <div className={`card-edge left ${variant === 'warning' ? 'warning-edge' : variant === 'critical' ? 'critical-edge' : ''}`}></div>
            <div className="card-header">
                <h2 className="section-title">{title}</h2>
            </div>
            <div className="table-responsive">
                <table className="cyber-table">
                    <thead>
                        <tr>
                            {columns.map((col, index) => (
                                <th key={index}>{col}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                                {row.map((cell, cellIndex) => (
                                    <td key={cellIndex}>{cell}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Table;
