import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/layout.css';

export default function TopNav({ rightContent, showBack = false, title }) {
  const navigate = useNavigate();

  return (
    <nav className="top-nav">
      {showBack ? (
        <button className="analysis-header__back" onClick={() => navigate(-1)}>
          <svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      ) : (
        <div className="top-nav__logo" onClick={() => navigate('/')}>
          <div className="top-nav__logo-icon">🎓</div>
          <span className="top-nav__logo-text">{title || 'ExamAI'}</span>
        </div>
      )}

      <div className="top-nav__actions">
        {rightContent}
      </div>
    </nav>
  );
}
