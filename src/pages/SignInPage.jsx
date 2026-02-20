import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/landing.css';

export default function SignInPage() {
  const navigate = useNavigate();
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="app-shell" style={{ display:'flex', flexDirection:'column', minHeight:'100vh' }}>

      {/* back button */}
      <nav className="top-nav">
        <button
          onClick={() => navigate(-1)}
          style={{ display:'flex', alignItems:'center', gap:6,
                   background:'none', border:'none', color:'var(--text-secondary)',
                   fontSize:14, cursor:'pointer', fontFamily:'var(--font-body)' }}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" strokeWidth="2">
            <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </button>
        <div className="top-nav__logo">
          <div className="top-nav__logo-icon">🎓</div>
          <span className="top-nav__logo-text">ExamAI</span>
        </div>
        <div style={{ width: 60 }} />
      </nav>

      <div style={{ flex:1, display:'flex', flexDirection:'column',
                    justifyContent:'center', padding:'40px 24px 60px' }}>

        <div className="signin-section__header anim-fade-up" style={{ marginBottom:32 }}>
          <h1 className="signin-section__title">Welcome Back</h1>
          <p className="signin-section__subtitle">Sign in to access your analytics dashboard</p>
        </div>

        <div className="signin-card anim-fade-up delay-1">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="form-input-wrap">
              <span className="form-input-wrap__icon">✉️</span>
              <input
                className="form-input form-input--icon"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <div className="form-row-between" style={{ marginBottom: 8 }}>
              <label className="form-label" style={{ marginBottom: 0 }}>Password</label>
              <span className="form-forgot">Forgot?</span>
            </div>
            <div className="form-input-wrap">
              <span className="form-input-wrap__icon">🔒</span>
              <input
                className="form-input form-input--icon"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button className="btn btn--primary" onClick={() => navigate('/dashboard')}>
            Sign In
          </button>

          <div className="signin-footer">
            Don't have an account?{' '}
            <a href="#">Join ExamAI Premium</a>
          </div>

          <div className="security-badge">
            <svg viewBox="0 0 24 24">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Enterprise Grade Security
          </div>
        </div>
      </div>
    </div>
  );
}
