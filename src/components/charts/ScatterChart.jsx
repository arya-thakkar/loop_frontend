import React from 'react';

const DOTS = [
  { cx: 45,  cy: 102, fill: '#ef4444' },
  { cx: 120, cy: 52,  fill: '#10b981' },
  { cx: 185, cy: 32,  fill: '#10b981' },
  { cx: 248, cy: 76,  fill: '#8b5cf6' },
];

export default function ScatterChart() {
  return (
    <div className="scatter-area">
      <svg viewBox="0 0 300 130" preserveAspectRatio="none">
        {/* grid */}
        {[32, 65, 98].map(y => (
          <line key={y} x1="0" y1={y} x2="300" y2={y}
            stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        ))}
        {[75, 150, 225].map(x => (
          <line key={x} x1={x} y1="0" x2={x} y2="130"
            stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        ))}

        {/* trend line */}
        <line x1="20" y1="112" x2="272" y2="14"
          stroke="rgba(139,92,246,0.3)" strokeWidth="1.5" strokeDasharray="5,4" />

        {/* dots */}
        {DOTS.map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r="9"
            fill={d.fill} opacity="0.85" />
        ))}
      </svg>
    </div>
  );
}
