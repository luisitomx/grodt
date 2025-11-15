import React, { useState } from 'react';
import './SignalsList.css';

function SignalsList({ signals, loading }) {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  if (loading) {
    return <div className="loading">Loading signals...</div>;
  }

  // Filter signals
  let filteredSignals = signals;
  if (filter !== 'all') {
    filteredSignals = signals.filter(s => s.status === filter);
  }

  // Sort signals
  filteredSignals = [...filteredSignals].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    } else if (sortBy === 'oldest') {
      return new Date(a.createdAt) - new Date(b.createdAt);
    }
    return 0;
  });

  return (
    <div className="signals-list-container">
      <div className="signals-header">
        <h2>All Signals ({filteredSignals.length})</h2>

        <div className="controls">
          <div className="filter-group">
            <label>Filter:</label>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="closed">Closed</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Sort:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>
      </div>

      {filteredSignals.length === 0 ? (
        <div className="no-signals">
          <p>No signals found</p>
        </div>
      ) : (
        <div className="signals-grid">
          {filteredSignals.map((signal) => (
            <div key={signal.id} className="signal-item">
              <div className="signal-item-header">
                <h3>{signal.symbol || 'Unknown Symbol'}</h3>
                <span className={`badge ${signal.status}`}>
                  {signal.status || 'pending'}
                </span>
              </div>

              <div className="signal-item-body">
                <div className="signal-row">
                  <span className="label">Type:</span>
                  <span className="value">{signal.type || 'N/A'}</span>
                </div>
                <div className="signal-row">
                  <span className="label">Entry:</span>
                  <span className="value">{signal.entry || 'N/A'}</span>
                </div>
                <div className="signal-row">
                  <span className="label">Target:</span>
                  <span className="value">{signal.target || 'N/A'}</span>
                </div>
                <div className="signal-row">
                  <span className="label">Stop Loss:</span>
                  <span className="value">{signal.stopLoss || 'N/A'}</span>
                </div>
              </div>

              <div className="signal-item-footer">
                <span className="timestamp">
                  {signal.createdAt ? new Date(signal.createdAt).toLocaleString() : 'N/A'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SignalsList;
