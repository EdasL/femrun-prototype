import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import './index.css'

function ChevronLeft() {
  return (
    <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
      <path d="M9 1L1.5 8.5L9 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function Phone({ children }) {
  return (
    <div className="phone-frame">
      {children}
    </div>
  )
}

// ──────────────────────────────────────────────
// Screen 1 — Onboarding Welcome
// ──────────────────────────────────────────────

function WelcomeScreen() {
  const navigate = useNavigate()
  return (
    <div className="screen">
      <div style={{ height: 12 }} />

      <div className="hero-illustration stagger-1">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="figures">
          <div className="figure">
            <div className="figure-head" />
            <div className="figure-body" />
          </div>
          <div className="figure">
            <div className="figure-head" />
            <div className="figure-body" />
          </div>
          <div className="figure">
            <div className="figure-head" />
            <div className="figure-body" />
          </div>
        </div>
        <div className="motion-lines">
          <div className="motion-line" />
          <div className="motion-line" />
          <div className="motion-line" />
        </div>
      </div>

      <h1 className="mt-32 stagger-2">Running is better<br />together</h1>

      <p className="mt-12 stagger-3" style={{ fontSize: 17 }}>
        Join a team of women who'll keep you motivated, accountable, and cheering you on — every step of the way.
      </p>

      <div className="flex-1" />

      <button className="btn btn-primary stagger-4" onClick={() => navigate('/goal')}>
        Get Started
      </button>
      <button className="btn btn-ghost mt-8 stagger-5" onClick={() => navigate('/home')}>
        Already have an account? Sign in
      </button>
    </div>
  )
}

// ──────────────────────────────────────────────
// Screen 2 — Choose Goal
// ──────────────────────────────────────────────

const GOALS = [
  { id: '5k', icon: '👟', title: 'First 5K', subtitle: 'Perfect for beginners ready to cross a finish line' },
  { id: '10k', icon: '🎯', title: '10K', subtitle: 'Take your running to the next level' },
  { id: 'half', icon: '🏅', title: 'Half Marathon', subtitle: 'The classic distance challenge' },
  { id: 'consistent', icon: '✨', title: 'Stay Consistent', subtitle: 'Build a lasting running habit' },
]

function GoalScreen() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(null)

  return (
    <div className="screen">
      <div className="nav-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ChevronLeft />
        </button>
        <div className="step-dots">
          <div className="step-dot active" />
          <div className="step-dot" />
        </div>
        <div style={{ width: 36 }} />
      </div>

      <h2 className="stagger-1">What's your<br />running goal?</h2>
      <p className="mt-8 stagger-2">We'll match you with the right team and coach.</p>

      <div className="flex flex-col gap-10 mt-24">
        {GOALS.map((g, i) => (
          <div
            key={g.id}
            className={`card card-selectable stagger-${i + 2} ${selected === g.id ? 'selected' : ''}`}
            onClick={() => setSelected(g.id)}
          >
            <div className="flex items-center gap-14">
              <span style={{ fontSize: 28, lineHeight: 1 }}>{g.icon}</span>
              <div className="flex-1">
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text)' }}>{g.title}</div>
                <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 2 }}>{g.subtitle}</div>
              </div>
              {selected === g.id && (
                <div className="check-circle" style={{ width: 20, height: 20 }}>
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1" />

      <button
        className="btn btn-primary mt-24"
        disabled={!selected}
        onClick={() => navigate('/team-select')}
      >
        Continue
      </button>
    </div>
  )
}

// ──────────────────────────────────────────────
// Screen 3 — Choose Coach / Team
// ──────────────────────────────────────────────

function TeamSelectScreen() {
  const navigate = useNavigate()
  return (
    <div className="screen">
      <div className="nav-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ChevronLeft />
        </button>
        <div className="step-dots">
          <div className="step-dot completed" />
          <div className="step-dot active" />
        </div>
        <div style={{ width: 36 }} />
      </div>

      <h2 className="stagger-1">Pick your coach<br />& team</h2>
      <p className="mt-8 stagger-2">Based on your goals, these teams are perfect for you.</p>

      <div className="team-card-featured mt-24 stagger-3">
        <div className="flex items-center gap-14 mb-16">
          <div className="avatar avatar-lg avatar-ring">S</div>
          <div>
            <div className="overline text-accent" style={{ fontSize: 13 }}>FIRST MILE</div>
            <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--text)', marginTop: 2 }}>Coach Sarah</div>
          </div>
        </div>

        <div className="flex gap-16 mb-16">
          <div className="flex items-center gap-6">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="3" width="14" height="12" rx="2" stroke="var(--text-tertiary)" strokeWidth="1.5"/>
              <path d="M1 7h14" stroke="var(--text-tertiary)" strokeWidth="1.5"/>
            </svg>
            <span className="text-footnote">8 weeks</span>
          </div>
          <div className="flex items-center gap-6">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="6.5" stroke="var(--text-tertiary)" strokeWidth="1.5"/>
              <path d="M8 4.5V8l2.5 2.5" stroke="var(--text-tertiary)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span className="text-footnote">3 runs/week</span>
          </div>
        </div>

        <div style={{
          padding: '10px 14px',
          background: 'var(--accent-soft)',
          borderRadius: 'var(--radius-sm)',
          marginBottom: 16
        }}>
          <span className="text-footnote text-accent" style={{ fontWeight: 600 }}>847 women</span>
          <span className="text-footnote"> on this team</span>
        </div>

        <p className="quote-text mb-20">
          "You're stronger than you think. Let's prove it together."
        </p>

        <button className="btn btn-primary" onClick={() => navigate('/home')}>
          Join Team
        </button>
      </div>

      <div className="team-card-compact mt-12 stagger-4">
        <div className="avatar avatar-ring">M</div>
        <div className="flex-1">
          <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>SUNRISE CREW</div>
          <div className="text-footnote mt-2">Coach Maya · 5K to 10K</div>
        </div>
        <span className="team-card-arrow">
          <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
            <path d="M1 1l5 5-5 5" stroke="var(--text-tertiary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </div>

      <div className="team-card-compact mt-8 stagger-5">
        <div className="avatar avatar-ring">N</div>
        <div className="flex-1">
          <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>MAMA RUNNERS</div>
          <div className="text-footnote mt-2">Coach Nia · Flexible schedule</div>
        </div>
        <span className="team-card-arrow">
          <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
            <path d="M1 1l5 5-5 5" stroke="var(--text-tertiary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </div>
    </div>
  )
}

// ──────────────────────────────────────────────
// Screen 4 — Home
// ──────────────────────────────────────────────

function WaveformBars({ played = 8, total = 24 }) {
  const heights = [4, 8, 14, 10, 18, 8, 12, 20, 6, 16, 10, 14, 8, 18, 6, 12, 20, 8, 14, 10, 6, 16, 8, 12]
  return (
    <div className="waveform">
      {heights.slice(0, total).map((h, i) => (
        <div
          key={i}
          className={`waveform-bar ${i < played ? 'played' : ''}`}
          style={{ height: h }}
        />
      ))}
    </div>
  )
}

function HomeScreen() {
  const navigate = useNavigate()
  const [, setTodayMode] = useState('plan') // 'plan' | 'easy'

  return (
    <div className="screen screen-padded-bottom">
      <div className="flex items-center justify-between mb-24">
        <div>
          <div className="overline text-accent mb-4">FIRST MILE</div>
          <div style={{ fontSize: 15, color: 'var(--text-secondary)' }}>Week 2 of 8</div>
        </div>
        <div className="avatar">S</div>
      </div>

      <div className="coach-card stagger-1">
        <div className="flex items-center gap-10 mb-8">
          <div className="avatar avatar-sm">S</div>
          <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>Coach Sarah</span>
        </div>
        <p className="text-callout" style={{ color: 'var(--text-secondary)' }}>
          "Week 2! You made it past the hardest part. This week we go a little longer."
        </p>
        <div className="audio-player">
          <button className="play-btn">
            <svg width="12" height="14" viewBox="0 0 12 14" fill="none">
              <path d="M1 1.5v11l10-5.5L1 1.5z" fill="white"/>
            </svg>
          </button>
          <WaveformBars played={8} total={24} />
          <span className="audio-time">0:42</span>
        </div>
      </div>

      <div className="card mt-16 stagger-2" style={{ background: 'var(--surface)' }}>
        <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
          <div>
            <div className="text-footnote" style={{ fontWeight: 700, color: 'var(--text)' }}>Not feeling OK today?</div>
            <div className="text-callout" style={{ color: 'var(--text-secondary)' }}>
              We can switch to a shorter, gentler session and still count it.
            </div>
          </div>
        </div>
        <div className="flex gap-10">
          <button
            className="btn btn-secondary"
            style={{ padding: '12px 14px', flex: 1 }}
            onClick={() => {
              setTodayMode('easy')
              navigate('/walk')
            }}
          >
            Short walk
          </button>
          <button
            className="btn btn-primary"
            style={{ padding: '12px 14px', flex: 1 }}
            onClick={() => setTodayMode('plan')}
          >
            Keep plan
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mt-28 mb-14">
        <span className="section-title">This Week</span>
      </div>

      <div className="schedule-list stagger-2">
        <div className="schedule-item">
          <span className="schedule-day">Mon</span>
          <div className="schedule-info">
            <div className="schedule-title">Easy Run</div>
            <div className="schedule-meta">20 min</div>
          </div>
          <div className="check-circle">
            <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
              <path d="M1 5L4.5 8.5L11 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        <div className="schedule-item schedule-item-today" onClick={() => navigate('/live')}>
          <span className="schedule-day" style={{ color: 'var(--accent)' }}>Wed</span>
          <div className="schedule-info">
            <div className="flex items-center gap-8">
              <div className="schedule-title">Walk/Run</div>
              <span className="today-badge">Today</span>
            </div>
            <div className="schedule-meta">25 min</div>
          </div>
          <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
            <path d="M1 1l5 5-5 5" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <div className="schedule-item">
          <span className="schedule-day">Sat</span>
          <div className="schedule-info">
            <div className="schedule-title">Team Run</div>
            <div className="schedule-meta">2km · 7:00 AM</div>
          </div>
        </div>
      </div>

      <div className="live-card mt-16 stagger-3" onClick={() => navigate('/live')}>
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="flex items-center gap-8 mb-4">
              <span className="live-badge">
                <span className="live-dot" />
                LIVE
              </span>
              <span className="text-footnote" style={{ fontWeight: 600 }}>Saturday 7:00 AM</span>
            </div>
            <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--text)' }}>Team Run — 2km Together</div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-footnote">52 teammates going</span>
          <button className="rsvp-btn" onClick={e => e.stopPropagation()}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7l3.5 3.5L12 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            I'm in
          </button>
        </div>
      </div>

      <TabBar active="home" />
    </div>
  )
}

// ──────────────────────────────────────────────
// Screen 5 — Live Team Run
// ──────────────────────────────────────────────

function LiveRunScreen() {
  const navigate = useNavigate()
  return (
    <div className="screen" style={{ paddingBottom: 36 }}>
      <div className="flex items-center justify-between mb-20">
        <div className="live-badge" style={{ padding: '6px 12px', fontSize: 13 }}>
          <span className="live-dot" />
          LIVE · 52 running now
        </div>
        <button
          className="back-btn"
          onClick={() => navigate('/home')}
          style={{ color: 'var(--text-secondary)' }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <div className="coach-card stagger-1" style={{ padding: '12px 16px' }}>
        <div className="flex items-center gap-10">
          <span style={{ fontSize: 16 }}>🎤</span>
          <p className="text-callout" style={{ fontStyle: 'italic', color: 'var(--text-secondary)', flex: 1 }}>
            "Keep that pace steady, you're halfway there!"
          </p>
          <span className="text-caption">Coach Sarah</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center stagger-2">
        <div className="run-timer">12:34</div>

        <div className="run-stats-row mt-24">
          <div className="run-stat">
            <div className="run-stat-value">1.1<span style={{ fontSize: 16, fontWeight: 400, marginLeft: 1 }}>km</span></div>
            <div className="run-stat-label">Distance</div>
          </div>
          <div className="run-stat">
            <div className="run-stat-value">5:42<span style={{ fontSize: 16, fontWeight: 400 }}>/km</span></div>
            <div className="run-stat-label">Pace</div>
          </div>
        </div>

        <div className="w-full mt-32" style={{ maxWidth: 280 }}>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: '55%' }} />
          </div>
          <div className="flex justify-between mt-6">
            <span className="text-caption">1.1 km</span>
            <span className="text-caption">2.0 km</span>
          </div>
        </div>
      </div>

      <div className="card stagger-3" style={{ marginBottom: 20 }}>
        <div className="live-feed">
          <div className="live-feed-item">
            <span className="live-feed-icon">🎉</span>
            <span><strong style={{ fontWeight: 600 }}>Emma</strong> finished! 2.0km</span>
          </div>
          <div className="live-feed-item">
            <span className="live-feed-icon">👏</span>
            <span><strong style={{ fontWeight: 600 }}>Lisa</strong> cheered you on</span>
          </div>
          <div className="live-feed-item">
            <span className="live-feed-icon">🏃‍♀️</span>
            <span><strong style={{ fontWeight: 600 }}>Maria</strong> hit 1.5km</span>
          </div>
        </div>
      </div>

      <div className="run-actions stagger-4 mb-20">
        <button className="action-btn">
          <span style={{ fontSize: 18 }}>👏</span>
          <span className="action-btn-label">Cheer</span>
        </button>
        <button className="action-btn">
          <span style={{ fontSize: 18 }}>🎤</span>
          <span className="action-btn-label">Voice</span>
        </button>
        <button className="action-btn">
          <span style={{ fontSize: 18 }}>💬</span>
          <span className="action-btn-label">Message</span>
        </button>
      </div>

      <div className="flex justify-center stagger-5">
        <button className="pause-btn" onClick={() => navigate('/home')}>
          <div className="pause-icon">
            <span />
            <span />
          </div>
        </button>
      </div>
    </div>
  )
}

// ──────────────────────────────────────────────
// Screen 6 — Team Activity
// ──────────────────────────────────────────────

function TeamActivityScreen() {
  return (
    <div className="screen screen-padded-bottom">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3>FIRST MILE</h3>
          <div className="text-footnote mt-2">Coach Sarah · 847 runners</div>
        </div>
        <div className="avatar avatar-ring">S</div>
      </div>

      <div className="stat-row mt-20 mb-24 stagger-1">
        <div className="stat-item">
          <div className="stat-value">312</div>
          <div className="stat-label">Runs</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">1,204</div>
          <div className="stat-label">KM</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">68%</div>
          <div className="stat-label">On Track</div>
        </div>
      </div>

      <div className="section-title mb-16">Activity</div>

      <div className="flex flex-col gap-10">
        <div className="activity-card stagger-2">
          <div className="activity-header">
            <div className="avatar" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>E</div>
            <div className="activity-content">
              <div className="activity-name">
                Emma <span style={{ fontWeight: 400, color: 'var(--text-secondary)' }}>completed Week 2</span>
              </div>
              <div className="activity-text">Finished her longest run yet — 2.1km! 🎉</div>
              <div className="activity-time">2 min ago</div>
              <div className="reaction-row">
                <button className="reaction">👏 24</button>
                <button className="reaction">💬 3</button>
              </div>
            </div>
          </div>
        </div>

        <div className="activity-card stagger-3">
          <div className="activity-header">
            <div className="avatar" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>L</div>
            <div className="activity-content">
              <div className="activity-name">
                Lisa <span style={{ fontWeight: 400, color: 'var(--text-secondary)' }}>hit a milestone</span>
              </div>
              <div className="activity-text">Completed 2 runs this week</div>
              <div className="activity-time">15 min ago</div>
              <div className="reaction-row">
                <button className="reaction">👏 18</button>
              </div>
            </div>
          </div>
        </div>

        <div className="activity-card stagger-4">
          <div className="activity-header">
            <div className="avatar avatar-ring">S</div>
            <div className="activity-content">
              <div className="activity-name">
                Coach Sarah
              </div>
              <div className="activity-text" style={{ fontStyle: 'italic' }}>
                "Great work this week team! 312 runs completed — you're all incredible. See you Saturday!"
              </div>
              <div className="activity-time">1 hr ago</div>
              <div className="reaction-row">
                <button className="reaction">❤️ 89</button>
                <button className="reaction">💬 12</button>
              </div>
            </div>
          </div>
        </div>

        <div className="activity-card stagger-5">
          <div className="activity-header">
            <div className="avatar" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>R</div>
            <div className="activity-content">
              <div className="activity-name">
                Rachel <span style={{ fontWeight: 400, color: 'var(--text-secondary)' }}>completed a run</span>
              </div>
              <div className="activity-text">Morning run — 1.8km in 12:04</div>
              <div className="activity-time">2 hr ago</div>
              <div className="reaction-row">
                <button className="reaction">👏 7</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ height: 24 }} />

      <TabBar active="community" />
    </div>
  )
}

// ──────────────────────────────────────────────
// Screen — Plan (Weekly)
// ──────────────────────────────────────────────

const WEEK = {
  label: 'Week 2 of 8',
  range: 'Feb 16–22',
  focus: 'Build consistency · 3 sessions',
  days: [
    { key: 'Mon', date: '16', title: 'Easy Run', meta: '20 min · RPE 4', status: 'done' },
    { key: 'Tue', date: '17', title: 'Recovery', meta: 'Optional mobility · 8 min', status: 'rest' },
    { key: 'Wed', date: '18', title: 'Walk/Run', meta: '25 min · intervals', status: 'today' },
    { key: 'Thu', date: '19', title: 'Recovery', meta: 'Breathing + stretch', status: 'rest' },
    { key: 'Fri', date: '20', title: 'Easy Run', meta: '22 min · relaxed', status: 'upcoming' },
    { key: 'Sat', date: '21', title: 'Team Run', meta: '2km · 7:00 AM', status: 'team' },
    { key: 'Sun', date: '22', title: 'Rest', meta: 'Off day', status: 'rest' },
  ]
}

function DayPill({ d, selected, onClick }) {
  const tone = {
    done: 'day-pill-done',
    today: 'day-pill-today',
    upcoming: 'day-pill-upcoming',
    rest: 'day-pill-rest',
    team: 'day-pill-team',
  }[d.status] || 'day-pill-upcoming'

  return (
    <button
      className={`day-pill ${tone} ${selected ? 'selected' : ''}`}
      onClick={onClick}
      aria-label={`${d.key} ${d.title}`}
    >
      <div className="day-pill-top">
        <span className="day-pill-dow">{d.key}</span>
        <span className="day-pill-date">{d.date}</span>
      </div>
      <div className="day-pill-dot" />
    </button>
  )
}

function PlanScreen() {
  const navigate = useNavigate()
  const [selectedKey, setSelectedKey] = useState('Wed')
  const selected = WEEK.days.find(d => d.key === selectedKey) || WEEK.days[2]

  const progressDone = WEEK.days.filter(d => d.status === 'done').length
  const progressTarget = 3
  const progressPct = Math.min(100, Math.round((progressDone / progressTarget) * 100))

  const detailText = (() => {
    if (selected.status === 'rest') return 'Recovery day. If you feel restless, keep it tiny: 8 minutes of mobility.'
    if (selected.status === 'done') return 'Nice. This one is in the bank — your plan adapts from consistency, not perfection.'
    if (selected.status === 'team') return 'This is social support, not performance. Show up, say hi, and keep it conversational.'
    return 'A gentle progression: keep the effort easy so next week feels doable.'
  })()

  return (
    <div className="screen screen-padded-bottom">
      <div className="flex items-center justify-between mb-24">
        <div>
          <div className="overline text-accent mb-4">FIRST MILE</div>
          <div style={{ fontSize: 15, color: 'var(--text-secondary)' }}>{WEEK.label} · {WEEK.range}</div>
        </div>
        <div className="avatar">S</div>
      </div>

      <div className="card" style={{ background: 'var(--surface)' }}>
        <div className="flex items-start justify-between">
          <div>
            <div className="text-footnote" style={{ fontWeight: 700, color: 'var(--text)' }}>Your focus</div>
            <div className="text-callout" style={{ marginTop: 3 }}>{WEEK.focus}</div>
          </div>
          <div className="mini-progress" aria-label="Week progress">
            <div className="mini-progress-value">{progressDone}/{progressTarget}</div>
            <div className="mini-progress-label">done</div>
          </div>
        </div>
        <div className="progress-track mt-12" style={{ height: 7 }}>
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      <div className="week-strip mt-16 stagger-1">
        {WEEK.days.map(d => (
          <DayPill
            key={d.key}
            d={d}
            selected={d.key === selectedKey}
            onClick={() => setSelectedKey(d.key)}
          />
        ))}
      </div>

      <div className="plan-detail mt-20 stagger-2">
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="text-caption">Selected</div>
            <div style={{ fontSize: 18, fontWeight: 650, color: 'var(--text)' }}>{selected.title}</div>
            <div className="text-footnote mt-4">{selected.meta}</div>
          </div>
          {selected.status === 'today' && (
            <span className="today-chip">Today</span>
          )}
          {selected.status === 'team' && (
            <span className="team-chip">Team</span>
          )}
          {selected.status === 'done' && (
            <span className="done-chip">Completed</span>
          )}
        </div>

        {selected.status === 'today' ? (
          <div>
            <div className="card" style={{ marginBottom: 12 }}>
              <div className="text-footnote" style={{ fontWeight: 700, color: 'var(--text)' }}>What to do</div>
              <div className="text-callout mt-6">
                Warm up 3 min → 6× (2 min run / 1 min walk) → cool down.
              </div>
              <div className="flex gap-10 mt-16">
                <button className="btn btn-primary" style={{ padding: '12px 14px', flex: 1 }} onClick={() => navigate('/live')}>Start</button>
                <button className="btn btn-secondary" style={{ padding: '12px 14px', flex: 1 }} onClick={() => navigate('/walk')}>Bad day option</button>
              </div>
            </div>

            <div className="card" style={{ background: 'var(--surface)' }}>
              <div className="flex items-start gap-12">
                <div className="support-icon">💬</div>
                <div>
                  <div className="text-footnote" style={{ fontWeight: 700, color: 'var(--text)' }}>Need an adjustment?</div>
                  <div className="text-callout mt-6">Message your coach. Swaps keep you on track without guilt.</div>
                  <button className="btn btn-ghost mt-12" style={{ justifyContent: 'flex-start', padding: 0 }}>
                    Ask Coach Sarah
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="card" style={{ background: 'var(--card)' }}>
            <div className="text-callout">{detailText}</div>
            <div className="flex gap-10 mt-16">
              <button className="btn btn-secondary" style={{ padding: '12px 14px', flex: 1 }} onClick={() => navigate('/home')}>Go to Today</button>
              <button className="btn btn-primary" style={{ padding: '12px 14px', flex: 1 }} disabled>Schedule</button>
            </div>
          </div>
        )}
      </div>

      <div className="section-title mt-28 mb-14 stagger-3">Team support</div>

      <div className="card stagger-4" style={{ background: 'var(--card)' }}>
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: 16, fontWeight: 650, color: 'var(--text)' }}>Saturday Team Run</div>
            <div className="text-footnote mt-4">52 teammates going · No leaderboards</div>
          </div>
          <button className="rsvp-btn" onClick={() => navigate('/community')}>See posts</button>
        </div>
      </div>

      <TabBar active="plan" />
    </div>
  )
}

// ──────────────────────────────────────────────
// Tab Bar
// ──────────────────────────────────────────────

function TabBar({ active }) {
  const navigate = useNavigate()
  const tabs = [
    {
      id: 'home', label: 'Home', path: '/home',
      icon: (
        <svg viewBox="0 0 24 24">
          <path d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 01-1.5 1.5h-4.125a.375.375 0 01-.375-.375V15a2.25 2.25 0 00-2.25-2.25h-1.5A2.25 2.25 0 009 15v6.125a.375.375 0 01-.375.375H4.5A1.5 1.5 0 013 20V10.5z" />
        </svg>
      )
    },
    {
      id: 'plan', label: 'Plan', path: '/plan',
      icon: (
        <svg viewBox="0 0 24 24">
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M8 2v2M16 2v2M4 9h16" />
          <circle cx="9" cy="13" r="1" fill="currentColor" stroke="none" />
          <circle cx="15" cy="13" r="1" fill="currentColor" stroke="none" />
          <circle cx="9" cy="17" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
    },
    {
      id: 'anytime', label: 'Anytime', path: '/anytime',
      icon: (
        <svg viewBox="0 0 24 24">
          <path d="M12 3v6" />
          <path d="M12 15v6" />
          <path d="M3 12h6" />
          <path d="M15 12h6" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )
    },
    {
      id: 'community', label: 'Community', path: '/community',
      icon: (
        <svg viewBox="0 0 24 24">
          <path d="M21 11a8 8 0 01-8 8H7l-4 3V11a8 8 0 018-8h2a8 8 0 018 8z" />
        </svg>
      )
    },
  ]

  return (
    <div className="tab-bar">
      {tabs.map(t => (
        <button
          key={t.id}
          className={`tab-item ${active === t.id ? 'active' : ''}`}
          onClick={() => navigate(t.path)}
        >
          {t.icon}
          <span className="tab-label">{t.label}</span>
        </button>
      ))}
    </div>
  )
}

// ──────────────────────────────────────────────
// Screen — Anytime (On-demand)
// ──────────────────────────────────────────────

function AnytimeScreen() {
  const navigate = useNavigate()
  return (
    <div className="screen screen-padded-bottom">
      <div className="flex items-center justify-between mb-12">
        <div>
          <div className="section-title">Anytime</div>
          <div className="text-footnote mt-4">Short sessions you can do whenever you have time.</div>
        </div>
      </div>

      <div className="card" style={{ background: 'var(--card)' }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>10 min reset</div>
        <div className="text-footnote mt-6">Breath + light mobility. Calm your nervous system.</div>
        <button className="btn btn-primary mt-16" onClick={() => navigate('/walk')}>Start</button>
      </div>

      <div className="card mt-12" style={{ background: 'var(--card)' }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>20 min yoga</div>
        <div className="text-footnote mt-6">Hips + hamstrings. Runner-friendly.</div>
        <button className="btn btn-secondary mt-16" onClick={() => navigate('/walk')}>Choose</button>
      </div>

      <div className="card mt-12" style={{ background: 'var(--card)' }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>20 min strength</div>
        <div className="text-footnote mt-6">Glutes + core. Minimal equipment.</div>
        <button className="btn btn-secondary mt-16" onClick={() => navigate('/walk')}>Choose</button>
      </div>

      <TabBar active="anytime" />
    </div>
  )
}

// ──────────────────────────────────────────────
// Screen — Community
// ──────────────────────────────────────────────

function CommunityScreen() {
  const navigate = useNavigate()
  return (
    <div className="screen screen-padded-bottom">
      <div className="flex items-center justify-between mb-12">
        <div>
          <div className="section-title">Community</div>
          <div className="text-footnote mt-4">Support, not competition.</div>
        </div>
        <button className="rsvp-btn" onClick={() => navigate('/community/new') } style={{ borderColor: 'var(--border)' }}>
          + Post
        </button>
      </div>

      <div className="card" style={{ background: 'var(--card)' }}>
        <div className="flex items-center gap-10">
          <div className="avatar" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>A</div>
          <div>
            <div style={{ fontWeight: 650, color: 'var(--text)' }}>Ava</div>
            <div className="text-footnote">New mom · Week 1</div>
          </div>
        </div>
        <div className="text-callout mt-12">Did a 10 minute walk while the baby slept. Counting it. Feeling proud.</div>
        <div className="reaction-row mt-12">
          <button className="reaction">💚 42</button>
          <button className="reaction">Reply</button>
        </div>
      </div>

      <div className="card mt-12" style={{ background: 'var(--card)' }}>
        <div className="flex items-center gap-10">
          <div className="avatar" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>M</div>
          <div>
            <div style={{ fontWeight: 650, color: 'var(--text)' }}>Mia</div>
            <div className="text-footnote">Office worker · Week 3</div>
          </div>
        </div>
        <div className="text-callout mt-12">Missed yesterday. Did the short option today. No guilt.</div>
        <div className="reaction-row mt-12">
          <button className="reaction">💚 18</button>
          <button className="reaction">Reply</button>
        </div>
      </div>

      <div className="card mt-12" style={{ background: 'var(--card)' }}>
        <div className="flex items-center gap-10">
          <div className="avatar avatar-ring">S</div>
          <div>
            <div style={{ fontWeight: 650, color: 'var(--text)' }}>Coach Sarah</div>
            <div className="text-footnote">Weekly note</div>
          </div>
        </div>
        <div className="text-callout mt-12" style={{ fontStyle: 'italic' }}>
          "If you miss a day, you didn't fail. Pick the smallest thing you can do today. That counts."
        </div>
        <div className="reaction-row mt-12">
          <button className="reaction">💚 109</button>
          <button className="reaction">Ask a question</button>
        </div>
      </div>

      <div className="card mt-16" style={{ background: 'var(--card)' }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>Small groups</div>
        <div className="text-footnote mt-6">Join a squad of 5–8 women or invite friends. (Phase 1: async support)</div>
        <button className="btn btn-secondary mt-16" disabled>Coming soon</button>
      </div>

      <TabBar active="community" />
    </div>
  )
}

// ──────────────────────────────────────────────
// Screen — Short Walk (Bad day option)
// ──────────────────────────────────────────────

function WalkScreen() {
  const navigate = useNavigate()
  return (
    <div className="screen" style={{ paddingBottom: 36 }}>
      <div className="header">
        <button className="back-btn" onClick={() => navigate(-1)} aria-label="Back">
          <ChevronLeft />
        </button>
        <span className="progress">Today</span>
      </div>

      <h2>Short walk</h2>
      <p className="mt-12" style={{ fontSize: 17 }}>
        Low energy days count. A 10–15 minute walk keeps the habit alive.
      </p>

      <div className="card mt-24">
        <div className="flex items-center justify-between">
          <div>
            <div className="overline text-accent mb-4">Option A</div>
            <div style={{ fontSize: 18, fontWeight: 650, color: 'var(--text)' }}>10 min easy walk</div>
            <div className="text-footnote mt-6">No pace targets, just breathe.</div>
          </div>
          <div style={{ fontSize: 28 }}>🚶‍♀️</div>
        </div>
        <button className="btn btn-primary mt-16" onClick={() => navigate('/home')}>Start</button>
      </div>

      <div className="card mt-12">
        <div className="flex items-center justify-between">
          <div>
            <div className="overline text-accent mb-4">Option B</div>
            <div style={{ fontSize: 18, fontWeight: 650, color: 'var(--text)' }}>15 min walk + stretch</div>
            <div className="text-footnote mt-6">A little movement, then recovery.</div>
          </div>
          <div style={{ fontSize: 28 }}>🧘‍♀️</div>
        </div>
        <button className="btn btn-secondary mt-16" onClick={() => navigate('/home')}>Choose this</button>
      </div>
    </div>
  )
}

// ──────────────────────────────────────────────
// App
// ──────────────────────────────────────────────

function App() {
  return (
    <BrowserRouter>
      <Phone>
        <Routes>
          <Route path="/" element={<WelcomeScreen />} />
          <Route path="/goal" element={<GoalScreen />} />
          <Route path="/team-select" element={<TeamSelectScreen />} />

          <Route path="/home" element={<HomeScreen />} />
          <Route path="/plan" element={<PlanScreen />} />
          <Route path="/anytime" element={<AnytimeScreen />} />
          <Route path="/community" element={<CommunityScreen />} />

          <Route path="/live" element={<LiveRunScreen />} />
          <Route path="/walk" element={<WalkScreen />} />
        </Routes>
      </Phone>
    </BrowserRouter>
  )
}

export default App
