import React from 'react';

/**
 * data: [{ label: string, value: number (0-100), active?: boolean }]
 */
export default function BarChart({ data = [] }) {
  const max = Math.max(...data.map(d => d.value), 1);

  return (
    <>
      <div className="bar-chart">
        {data.map((d, i) => (
          <div key={i} className="bar-chart__group">
            <div
              className={`bar-chart__fill${d.active ? ' bar-chart__fill--active' : ''}`}
              style={{ height: `${(d.value / max) * 100}%` }}
            />
          </div>
        ))}
      </div>
      <div className="bar-chart__labels">
        {data.map((d, i) => (
          <span key={i} className="bar-chart__label">{d.label}</span>
        ))}
      </div>
    </>
  );
}
