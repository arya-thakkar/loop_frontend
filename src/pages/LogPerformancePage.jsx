import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/layout.css';
import '../styles/components.css';
import '../styles/log-performance.css';

export default function LogPerformancePage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState('correct');

  return (
    <div className="app-shell">

      {/* TOP NAV */}
      <nav className="top-nav">
        <div className="top-nav__logo">
          <div className="top-nav__logo-icon">🎓</div>
          <span className="top-nav__logo-text" style={{ letterSpacing:'0.06em', fontSize:15 }}>
            EXAMAI
          </span>
        </div>
        <div className="icon-btn">
          <svg viewBox="0 0 24 24">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0" strokeLinecap="round"/>
          </svg>
        </div>
      </nav>

      <div className="page-content" style={{ paddingBottom: 120 }}>

        <div className="log-form-card anim-fade-up">
          <h1 className="log-form-card__title">Log Performance</h1>
          <p className="log-form-card__subtitle">Record your latest test metrics</p>

          {/* Subject */}
          <div className="form-group">
            <label className="form-label">Subject</label>
            <select className="form-select">
              <option value="" disabled>Select Subject</option>
              <option>Mathematics</option>
              <option>Biology</option>
              <option>Chemistry</option>
              <option>Physics</option>
              <option>English</option>
            </select>
          </div>

          {/* Topic */}
          <div className="form-group">
            <label className="form-label">Topic</label>
            <input className="form-input" type="text" placeholder="e.g. Quantum Mechanics" />
          </div>

          {/* Question ID + Time */}
          <div className="form-row-grid" style={{ marginBottom: 20 }}>
            <div className="form-group">
              <label className="form-label">Question ID</label>
              <input className="form-input" type="text" placeholder="#1042" />
            </div>
            <div className="form-group">
              <label className="form-label">Time (Min)</label>
              <input className="form-input" type="number" placeholder="0" min="0" />
            </div>
          </div>

          {/* Result Status */}
          <div className="form-group">
            <label className="form-label">Result Status</label>
            <div className="status-toggle">
              <button
                className={`status-btn status-btn--correct${status === 'correct' ? ' active' : ''}`}
                onClick={() => setStatus('correct')}
              >
                <svg viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Correct
              </button>
              <button
                className={`status-btn status-btn--incorrect${status === 'incorrect' ? ' active' : ''}`}
                onClick={() => setStatus('incorrect')}
              >
                <svg viewBox="0 0 24 24">
                  <line x1="18" y1="6" x2="6" y2="18" strokeLinecap="round"/>
                  <line x1="6" y1="6" x2="18" y2="18" strokeLinecap="round"/>
                </svg>
                Incorrect
              </button>
            </div>
          </div>

          {/* Submit */}
          <button className="btn btn--primary">
            Submit Performance
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="white" fill="none" strokeWidth="2.2">
              <path d="M5 12h14"/><path d="m12 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Upload */}
          <button className="btn-upload">
            <svg viewBox="0 0 24 24">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Upload CSV Data
          </button>
        </div>

        {/* Tip */}
        <div className="efficiency-tip anim-fade-up delay-2">
          Efficiency tip: Use <span className="kbd">Tab</span> to jump between fields.
        </div>
      </div>

      {/* BOTTOM NAV */}
      <nav className="log-bottom-nav">
        {[
          {
            label: 'Input', path: '/log-performance', active: true,
            icon: <svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
          },
          {
            label: 'History', path: '#',
            icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
          },
          {
            label: 'Analytics', path: '/analysis',
            icon: <svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
          },
          {
            label: 'Settings', path: '#',
            icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M5.07 19.07a10 10 0 0 1 0-14.14"/></svg>,
          },
        ].map((item) => (
          <button
            key={item.label}
            className={`log-nav-item${item.active ? ' active' : ''}`}
            onClick={() => item.path !== '#' && navigate(item.path)}
          >
            <div className={`log-nav-icon${item.active ? ' active' : ''}`}>
              {item.icon}
            </div>
            <span className="log-nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
