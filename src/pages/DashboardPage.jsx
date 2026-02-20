import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/layout/BottomNav';
import BarChart  from '../components/charts/BarChart';
import LineChart from '../components/charts/LineChart';
import ProgressBar from '../components/ui/ProgressBar';
import '../styles/layout.css';
import '../styles/dashboard.css';
import '../styles/components.css';

const BAR_DATA = [
  { label: 'MATH', value: 58 },
  { label: 'BIO',  value: 92, active: true },
  { label: 'CHEM', value: 71 },
  { label: 'PHYS', value: 39 },
];

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="app-shell">

      {/* ── STICKY HEADER ── */}
      <header className="top-nav">
        <div className="top-nav__logo">
          <div className="top-nav__logo-icon">✨</div>
          <div>
            <div className="dash-header__tier">ExamAI Pro</div>
            <div className="dash-header__name">Welcome back, Alex</div>
          </div>
        </div>
        <div className="top-nav__actions">
          <div className="icon-btn">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35" strokeLinecap="round"/></svg>
          </div>
          <div className="icon-btn">
            <svg viewBox="0 0 24 24">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0" strokeLinecap="round"/></svg>
          </div>
        </div>
      </header>

      {/* ── STAT CARDS ── */}
      <div className="stats-grid anim-fade-up">
        {[
          {
            label: 'Accuracy', value: '78.4%',
            meta: '↗ +2.5% this week', metaClass: 'stat-change stat-change--up',
            icon: <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round"/></svg>,
          },
          {
            label: 'Tests', value: '42',
            meta: 'Last: Mock Exam #8', metaClass: '',
            icon: <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
          },
          {
            label: 'Strongest', value: 'Biology',
            meta: '92% Average score', metaClass: '',
            icon: <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>,
          },
          {
            label: 'Weakest', value: 'Physics',
            meta: 'Focus on Mechanics', metaClass: '',
            icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>,
          },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <div className="stat-card__top">
              <span className="stat-card__label">{s.label}</span>
              <div className="stat-card__icon">{s.icon}</div>
            </div>
            <div className={`stat-card__value${s.value.length > 6 ? ' stat-card__value--md' : ''}`}>
              {s.value}
            </div>
            <div className={`stat-card__meta ${s.metaClass}`}>{s.meta}</div>
          </div>
        ))}
      </div>

      {/* ── PERFORMANCE ANALYTICS ── */}
      <div className="dash-section anim-fade-up delay-1">
        <div className="section-header">
          <h2 className="section-header__title">Performance Analytics</h2>
          <button className="section-header__action" onClick={() => navigate('/analysis')}>
            View History
          </button>
        </div>

        {/* Bar chart */}
        <div className="chart-card">
          <div className="chart-card__label">Subject-wise Accuracy</div>
          <div className="chart-card__value">72% <span>Avg</span></div>
          <BarChart data={BAR_DATA} />
        </div>

        {/* Line chart */}
        <div className="chart-card">
          <div className="chart-card__label">30-Day Progress</div>
          <div className="chart-card__value">+5% <span>Improvement</span></div>
          <LineChart />
        </div>
      </div>

      {/* ── AI RECOMMENDATIONS ── */}
      <div className="dash-section anim-fade-up delay-2">
        <div className="section-header">
          <h2 className="section-header__title">
            AI Recommendations
            <span className="badge badge--purple">SMART</span>
          </h2>
        </div>

        <div className="reco-list">
          <div className="reco-item" onClick={() => navigate('/analysis')}>
            <div className="reco-item__icon reco-item__icon--chem">🔬</div>
            <div className="reco-item__body">
              <div className="reco-item__title">Focus Topic: Organic Chemistry</div>
              <div className="reco-item__desc">Low accuracy detected in reaction mechanisms.</div>
            </div>
            <div className="reco-item__chevron">
              <svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>

          <div className="reco-item">
            <div className="reco-item__icon reco-item__icon--timer">⏱️</div>
            <div className="reco-item__body">
              <div className="reco-item__title">Pacing Warning</div>
              <div className="reco-item__desc">Reduce 5s per MCQ to finish within limits.</div>
            </div>
            <div className="reco-item__chevron">
              <svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
        </div>

        {/* Daily goal */}
        <div className="goal-card">
          <div className="goal-card__top">
            <div className="goal-card__left">
              <div className="goal-card__check">
                <svg viewBox="0 0 24 24">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="22 4 12 14.01 9 11.01" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="goal-card__label">Daily Practice Goal</span>
            </div>
            <span className="goal-card__count">20/50 Qs</span>
          </div>
          <ProgressBar value={40} color="green" />
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
