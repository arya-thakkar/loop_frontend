import React from 'react';

export default function LineChart() {
  return (
    <div className="line-chart">
      <svg viewBox="0 0 300 90" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lineAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#7c3aed" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0"   />
          </linearGradient>
        </defs>

        {/* subtle grid */}
        {[22, 44, 66].map(y => (
          <line key={y} x1="0" y1={y} x2="300" y2={y}
            stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        ))}

        {/* gradient area */}
        <path
          d="M0,72 C30,67 55,78 90,60 C125,44 145,82 190,32 C220,8 260,20 300,14 L300,90 L0,90 Z"
          fill="url(#lineAreaGrad)"
        />

        {/* line */}
        <path
          d="M0,72 C30,67 55,78 90,60 C125,44 145,82 190,32 C220,8 260,20 300,14"
          fill="none" stroke="#8b5cf6" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round"
        />

        {/* dots */}
        <circle cx="90"  cy="60" r="4" fill="#8b5cf6" />
        <circle cx="190" cy="32" r="4" fill="#8b5cf6" />
        <circle cx="300" cy="14" r="5" fill="#8b5cf6"
          stroke="rgba(139,92,246,0.38)" strokeWidth="5" />
      </svg>

      <div className="week-labels">
        {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map(w => (
          <span key={w} className="week-label">{w}</span>
        ))}
      </div>
    </div>
  );
}
