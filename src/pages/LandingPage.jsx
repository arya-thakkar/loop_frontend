import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/landing.css';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="app-shell">

      {/* ── TOP NAV ── */}
      <nav className="top-nav">
        <div className="top-nav__logo">
          <div className="top-nav__logo-icon">🎓</div>
          <span className="top-nav__logo-text">ExamAI</span>
        </div>
        <button className="nav-link" onClick={() => navigate('/signin')}
          style={{ background:'none', border:'none', color:'var(--purple-bright)',
                   fontSize:14, fontWeight:500, cursor:'pointer',
                   fontFamily:'var(--font-body)' }}>
          Login
        </button>
      </nav>

      {/* ── HERO ── */}
      <section className="hero anim-fade-up">
        <div className="hero__badge">
          <span className="badge__dot" />
          Next-Gen Analytics
        </div>

        <h1 className="hero__heading">
          <span className="white">Precision<br />Intelligence<br /></span>
          <span className="gold">for Competitive<br />Exams</span>
        </h1>

        <p className="hero__desc">
          AI-driven competitive exam analytics. Transform your preparation with precision
          intelligence. Our AI engine decodes patterns in your performance to provide a
          roadmap to success.
        </p>

        <div className="hero__actions">
          <button className="btn btn--primary" onClick={() => navigate('/dashboard')}>
            Get Started Now
          </button>
          <button className="btn btn--secondary">
            View Demo
          </button>
        </div>
      </section>

      {/* ── CORE FEATURES ── */}
      <section className="features">
        <div className="features__header anim-fade-up">
          <h2 className="features__title">Core Features</h2>
          <p className="features__subtitle">Engineered for high-stakes performance</p>
        </div>

        {[
          {
            icon: (
              <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/>
                <rect x="3" y="14" width="7" height="7" rx="1"/>
                <path d="M14 3h7v4h-7z"/><path d="M14 10h7v11H14z"/></svg>
            ),
            title: 'Question-Level Analysis',
            desc:  'Deep dive into time spent per question and identify error patterns across topics to optimize your strategy.',
            delay: 'delay-1',
          },
          {
            icon: (
              <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/>
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                <path d="M18 9l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            ),
            title: 'AI Student Profiling',
            desc:  'A holistic understanding of your cognitive strengths and weaknesses based on historical performance data.',
            delay: 'delay-2',
          },
          {
            icon: (
              <svg viewBox="0 0 24 24">
                <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
                  strokeLinecap="round" strokeLinejoin="round"/></svg>
            ),
            title: 'Adaptive Study Plans',
            desc:  'Dynamically evolving schedules that adapt in real-time based on your progress and mastery level.',
            delay: 'delay-3',
          },
        ].map((f) => (
          <div key={f.title} className={`feature-card anim-fade-up ${f.delay}`}>
            <div className="feature-card__icon">{f.icon}</div>
            <h3 className="feature-card__title">{f.title}</h3>
            <p className="feature-card__desc">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* ── SIGN IN ── */}
      <section className="signin-section">
        <div className="signin-section__header anim-fade-up">
          <h2 className="signin-section__title">Welcome Back</h2>
          <p className="signin-section__subtitle">Sign in to access your analytics dashboard</p>
        </div>

        <div className="signin-card anim-fade-up delay-1">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="form-input-wrap">
              <span className="form-input-wrap__icon">✉️</span>
              <input className="form-input form-input--icon" type="email" placeholder="name@example.com" />
            </div>
          </div>

          <div className="form-group">
            <div className="form-row-between" style={{ marginBottom: 8 }}>
              <label className="form-label" style={{ marginBottom: 0 }}>Password</label>
              <span className="form-forgot">Forgot?</span>
            </div>
            <div className="form-input-wrap">
              <span className="form-input-wrap__icon">🔒</span>
              <input className="form-input form-input--icon" type="password" placeholder="••••••••" />
            </div>
          </div>

          <button className="btn btn--primary" onClick={() => navigate('/dashboard')}>
            Sign In
          </button>

          <div className="signin-footer">
            Don't have an account?{' '}
            <a onClick={() => navigate('/signin')}>Join ExamAI Premium</a>
          </div>

          <div className="security-badge">
            <svg viewBox="0 0 24 24">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Enterprise Grade Security
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="site-footer">
        <div className="site-footer__logo">
          <div className="site-footer__logo-icon">🎓</div>
          <span className="site-footer__logo-text">ExamAI</span>
        </div>
        <nav className="site-footer__links">
          {['Privacy', 'Terms', 'Security', 'Support'].map((lnk, i) => (
            <React.Fragment key={lnk}>
              {i > 0 && <span className="site-footer__dot" />}
              <button>{lnk}</button>
            </React.Fragment>
          ))}
        </nav>
        <p className="site-footer__copy">© 2024 ExamAI Analytics. All rights reserved.</p>
      </footer>

    </div>
  );
}
