import React from 'react';
import { useNavigate } from 'react-router-dom';
import ScatterChart from '../components/charts/ScatterChart';
import ProgressBar  from '../components/ui/ProgressBar';
import '../styles/layout.css';
import '../styles/components.css';
import '../styles/analysis.css';

const ITEM_ROWS = [
  { num: '01', statusColor: 'var(--green-light)',  topic: 'Algebra',       time: '22s',  timeClass: '' },
  { num: '02', statusColor: 'var(--red-light)',     topic: 'Trigonometry',  time: '112s', timeClass: 'item-table__time--slow', statusX: true },
  { num: '03', statusColor: 'var(--green-light)',  topic: 'Data Analysis',  time: '45s',  timeClass: '' },
  { num: '04', statusColor: 'var(--gold-light)',   topic: 'Geometry',       time: '14s',  timeClass: 'item-table__time--fast', timeIcon: true },
];

function StatusIcon({ color, isX, isTimer }) {
  if (isTimer) return (
    <svg className="status-icon" viewBox="0 0 24 24" stroke={color} fill="none" strokeWidth="2.2">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  if (isX) return (
    <svg className="status-icon" viewBox="0 0 24 24" stroke={color} fill="none" strokeWidth="2.2">
      <circle cx="12" cy="12" r="10"/>
      <line x1="15" y1="9" x2="9" y2="15" strokeLinecap="round"/>
      <line x1="9" y1="9" x2="15" y2="15" strokeLinecap="round"/>
    </svg>
  );
  return (
    <svg className="status-icon" viewBox="0 0 24 24" stroke={color} fill="none" strokeWidth="2.2">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="9 12 11 14 15 10" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function AnalysisPage() {
  const navigate = useNavigate();

  return (
    <div className="app-shell">

      {/* ANALYSIS HEADER */}
      <header className="analysis-header">
        <button className="analysis-header__back" onClick={() => navigate(-1)}>
          <svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <div className="analysis-header__center">
          <h1 className="analysis-header__title">SAT Mock #4 Analysis</h1>
          <p className="analysis-header__subtitle">Completed on Oct 24, 2023</p>
        </div>
        <button className="share-btn">
          <svg viewBox="0 0 24 24">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
            <polyline points="16 6 12 2 8 6"/>
            <line x1="12" y1="2" x2="12" y2="15"/>
          </svg>
        </button>
      </header>

      <div className="page-content">

        {/* STATS */}
        <div className="analysis-stats-grid anim-fade-up">
          {[
            { label:'Score',      value:'1480', unit:'/1600', badge:'↑ +40',    badgeClass:'stat-change stat-change--up' },
            { label:'Percentile', value:'98',   unit:'th',    badge:'Top 2%',   badgeClass:'stat-change', style:{color:'var(--purple-bright)'} },
            { label:'Accuracy',   value:'92',   unit:'%',     badge:'8 errors', badgeClass:'stat-change stat-change--muted' },
            { label:'Avg Time',   value:'48',   unit:'s',     badge:'🔴 +5s avg', badgeClass:'stat-change stat-change--down' },
          ].map((s) => (
            <div key={s.label} className="analysis-stat">
              <div className="analysis-stat__label">{s.label}</div>
              <div className="analysis-stat__value">
                {s.value}<span className="unit">{s.unit}</span>
              </div>
              <div className={s.badgeClass} style={s.style}>{s.badge}</div>
            </div>
          ))}
        </div>

        {/* SCATTER */}
        <div className="scatter-card anim-fade-up delay-1">
          <div className="scatter-card__header">
            <span className="scatter-card__title">Speed vs. Accuracy Correlation</span>
            <button className="info-btn">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            </button>
          </div>
          <div className="scatter-axis-wrap">
            <span className="scatter-axis-label">↑ Accuracy %</span>
            <span className="scatter-axis-label">Speed (sec) →</span>
          </div>
          <ScatterChart />
          <p className="scatter-note">Performance dips when answering in under 20 seconds.</p>
        </div>

        {/* PROFICIENCY */}
        <div className="anim-fade-up delay-2">
          <div className="section-header">
            <h2 className="section-header__title">Topic Proficiency Breakdown</h2>
          </div>

          {[
            { name:'Algebra: Linear Equations',        value:95, color:'green',  badge:'95% Mastery',  badgeClass:'proficiency-badge--mastery' },
            { name:'Problem Solving: Data Analysis',   value:72, color:'purple', badge:'72% Progress', badgeClass:'proficiency-badge--progress' },
            { name:'Advanced Math: Trigonometry',      value:38, color:'red',    badge:'38% Critical', badgeClass:'proficiency-badge--critical' },
          ].map((p) => (
            <div key={p.name} className="proficiency-item">
              <div className="proficiency-header">
                <span className="proficiency-name">{p.name}</span>
                <span className={`proficiency-badge ${p.badgeClass}`}>{p.badge}</span>
              </div>
              <ProgressBar value={p.value} color={p.color} />
            </div>
          ))}
        </div>

        {/* ITEM TABLE */}
        <div className="anim-fade-up delay-3">
          <div className="section-header">
            <h2 className="section-header__title">Item Performance</h2>
            <button className="section-header__action">View All ↗</button>
          </div>

          <div className="item-table">
            <div className="item-table__head">
              <span className="item-table__col-label">Q#</span>
              <span className="item-table__col-label">Status</span>
              <span className="item-table__col-label">Topic</span>
              <span className="item-table__col-label" style={{textAlign:'right'}}>Time</span>
            </div>

            {ITEM_ROWS.map((r) => (
              <div key={r.num} className="item-table__row">
                <span className="item-table__num">{r.num}</span>
                <StatusIcon
                  color={r.statusColor}
                  isX={r.statusX}
                  isTimer={r.timeIcon}
                />
                <span className="item-table__topic">{r.topic}</span>
                <span className={`item-table__time ${r.timeClass}`}>{r.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* STUDY PLAN */}
        <div className="study-plan anim-fade-up delay-4">
          <div className="study-plan__header">
            <div className="study-plan__avatar">✨</div>
            <div>
              <div className="study-plan__title">ExamAI Study Plan</div>
              <div className="study-plan__subtitle">Personalized strategy for your next milestone</div>
            </div>
          </div>

          {[
            {
              label: 'Phase 1: Immediate Gap Fill',
              text: <>Focus on <strong>Trigonometry Identities</strong>. You missed 3/4 questions in this category, averaging 90s+ per question. Dedicate 2 hours to unit circle drills.</>,
            },
            {
              label: 'Phase 2: Speed Optimization',
              text: <>Your accuracy in <strong>Linear Algebra</strong> is high, but you're over-calculating. Practice "Elimination Method" to reduce solving time by 15s.</>,
            },
            {
              label: 'Phase 3: Full Length Simulation',
              text: <>Take a timed Section 3 Math test on Sunday. Focus specifically on your <strong>"Pacing alarm"</strong> — don't spend more than 75s on any single item.</>,
            },
          ].map((ph) => (
            <div key={ph.label} className="study-phase">
              <div className="study-phase__label">
                <span className="study-phase__dot" />
                {ph.label}
              </div>
              <p className="study-phase__text">{ph.text}</p>
            </div>
          ))}

          <button className="btn-generate">
            <svg viewBox="0 0 24 24">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Generate New Practice Drills
          </button>
        </div>

      </div>

      {/* BOTTOM NAV */}
      <nav className="analysis-bottom-nav">
        {[
          { label:'Dashboard', path:'/dashboard', icon:<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg> },
          { label:'Tests',     path:'#',          icon:<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> },
          { label:'Analysis',  path:'/analysis',  active:true, icon:<svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
          { label:'Profile',   path:'#',          icon:<svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> },
        ].map((item) => (
          <button
            key={item.label}
            className={`analysis-nav-item${item.active ? ' active' : ''}`}
            onClick={() => item.path !== '#' && navigate(item.path)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
