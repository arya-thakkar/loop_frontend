import React from 'react';

export default function StatCard({ label, value, meta, metaClass = '', icon }) {
  return (
    <div className="stat-card">
      <div className="stat-card__top">
        <span className="stat-card__label">{label}</span>
        {icon && <div className="stat-card__icon">{icon}</div>}
      </div>
      <div className={`stat-card__value${value && value.length > 6 ? ' stat-card__value--md' : ''}`}>
        {value}
      </div>
      <div className={`stat-card__meta ${metaClass}`}>{meta}</div>
    </div>
  );
}
