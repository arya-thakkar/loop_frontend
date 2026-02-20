import React from 'react';

export default function ProgressBar({ value = 0, color = 'purple' }) {
  return (
    <div className="progress-bar">
      <div
        className={`progress-fill progress-fill--${color}`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
