import React from 'react';
import './StatusBadge.css';

const statusColors = {
  available: '#4ade80', // green
  occupied: '#ef4444', // red
  reserved: '#f59e0b', // orange
};

const StatusBadge = ({ status }) => (
  <span
    className="status-badge"
    style={{ backgroundColor: statusColors[status] || '#888' }}
  >
    {status}
  </span>
);

export default StatusBadge;
