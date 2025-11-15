import React from 'react';
import './Dashboard.css';

function Dashboard({ signals, loading }) {
  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  const stats = {
    total: signals.length,
    active: signals.filter(s => s.status === 'active').length,
    closed: signals.filter(s => s.status === 'closed').length,
  };

  const recentSignals = signals.slice(0, 5);

  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Signals</h3>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="stat-card">
          <h3>Active Signals</h3>
          <div className="stat-value active">{stats.active}</div>
        </div>
        <div className="stat-card">
          <h3>Closed Signals</h3>
          <div className="stat-value closed">{stats.closed}</div>
        </div>
      </div>

      <div className="recent-signals">
        <h3>Recent Signals</h3>
        {recentSignals.length === 0 ? (
          <p className="no-data">No signals available</p>
        ) : (
          <div className="signals-list">
            {recentSignals.map((signal) => (
              <div key={signal.id} className="signal-card">
                <div className="signal-header">
                  <span className="signal-symbol">{signal.symbol || 'N/A'}</span>
                  <span className={`signal-status ${signal.status}`}>
                    {signal.status || 'pending'}
                  </span>
                </div>
                <div className="signal-details">
                  <p>Type: {signal.type || 'N/A'}</p>
                  <p>Entry: {signal.entry || 'N/A'}</p>
                  <p>Created: {signal.createdAt ? new Date(signal.createdAt).toLocaleString() : 'N/A'}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
