import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './index.css'

// ──────────────────────────────────────────────
// Image URLs (from femrun.com)
// ──────────────────────────────────────────────

const IMG = {
  hero: 'https://framerusercontent.com/images/czVtMDwaSEIA9nAGO2KAmgCs.jpg',
  appScreen: 'https://framerusercontent.com/images/BPM6pSmATmmXly4L70AMEeHUIk.webp',
  erin: 'https://framerusercontent.com/images/irUwqNYN1o16Tt3dOPTBiP8ggyU.png',
  taylor: 'https://framerusercontent.com/images/DYrYnSBgKDUaM92AwTaQuGb5hM.png',
  brianna: 'https://framerusercontent.com/images/8xMjyn11Dm2LBiEVgdKeflxqA.png',
  katie: 'https://framerusercontent.com/images/JAzXiOeTbH80m99bwm2DHLHjIVI.png',
  colin: 'https://framerusercontent.com/images/UchNpoYvyIRxMLKQWAtRoTOc.png',
  megan: 'https://framerusercontent.com/images/MghiVo06XMPLIQqhwLd3xfZlg2g.png',
  matt: 'https://framerusercontent.com/images/ApEQmZO8LeCGOupH0sgDA30VHk.png',
  chris: 'https://framerusercontent.com/images/8W59DheqP1rGpYlfMpCVDPzxt8.png',
}

const TRAINERS = [
  { id: 'erin', name: 'Erin Callahan', role: 'Running Coach', img: IMG.erin },
  { id: 'taylor', name: 'Taylor Whitman', role: 'Training Plans', img: IMG.taylor },
  { id: 'brianna', name: 'Brianna Cole', role: 'Movement & Mobility', img: IMG.brianna },
  { id: 'katie', name: 'Katie Monroe', role: 'Running & Yoga', img: IMG.katie },
  { id: 'colin', name: 'Colin Mercer', role: 'Running Coach', img: IMG.colin },
  { id: 'megan', name: 'Megan Rhodes', role: 'Nutrition & Wellness', img: IMG.megan },
  { id: 'matt', name: 'Matt Donnelly', role: 'Physiotherapist', img: IMG.matt },
  { id: 'chris', name: 'Chris Porter', role: 'Physio & Rehab', img: IMG.chris },
]

function img(url, w = 200) {
  return `${url}?width=${w}`
}

// ──────────────────────────────────────────────
// Shared Components
// ──────────────────────────────────────────────

function ChevronLeft() {
  return (
    <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
      <path d="M9 1L1.5 8.5L9 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function Phone({ children }) {
  return <div className="phone-frame">{children}</div>
}

// ──────────────────────────────────────────────
// Onboarding 1 — Welcome
// ──────────────────────────────────────────────

function WelcomeScreen() {
  const navigate = useNavigate()
  return (
    <div className="screen screen-flush">
      <div className="onboarding-hero">
        <div className="onboarding-hero-img">
          <video
            src="https://videos.pexels.com/video-files/2785531/2785531-uhd_1440_2560_25fps.mp4"
            autoPlay
            loop
            muted
            playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </div>

      <div className="onboarding-content">
        <h1 className="stagger-1">For women who<br/>want to run.</h1>
        <p className="mt-10 stagger-2">
          A plan that adapts to your life. A team that keeps you going.
        </p>

        <div className="stagger-3 mt-20">
          <div className="social-proof">
            <div className="social-proof-dots">
              <div className="social-proof-dot" style={{ overflow: 'hidden', padding: 0 }}>
                <img src={img(IMG.erin, 44)} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="social-proof-dot" style={{ overflow: 'hidden', padding: 0 }}>
                <img src={img(IMG.katie, 44)} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="social-proof-dot" style={{ overflow: 'hidden', padding: 0 }}>
                <img src={img(IMG.brianna, 44)} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
            <span>2,000+ women already running</span>
          </div>
        </div>

        <div className="flex-1" />

        <button className="btn btn-primary stagger-4" onClick={() => navigate('/onboarding/how')}>
          Get Started
        </button>
        <button className="btn btn-ghost mt-8 stagger-5" onClick={() => navigate('/home')}>
          Already have an account? Sign in
        </button>
      </div>
    </div>
  )
}

// ──────────────────────────────────────────────
// Onboarding 2 — How It Works (trust-building)
// ──────────────────────────────────────────────

function HowItWorksScreen() {
  const navigate = useNavigate()
  return (
    <div className="screen">
      <div style={{ height: 24 }} />

      <h2 className="stagger-1">How it works</h2>
      <p className="mt-6 stagger-2">A plan that adapts to you. A team that keeps you going.</p>

      <div className="flex flex-col gap-24 mt-32">
        <div className="hiw-step stagger-2">
          <div className="hiw-num">1</div>
          <div className="hiw-text">
            <div className="hiw-title">Answer a few quick questions</div>
            <div className="hiw-desc">About your goals, experience, and schedule — so your plan is built around you.</div>
          </div>
        </div>

        <div className="hiw-step stagger-3">
          <div className="hiw-num">2</div>
          <div className="hiw-text">
            <div className="hiw-title">Get matched with a coach</div>
            <div className="hiw-desc">A real person who adapts your plan, records sessions for you, and checks in when things get hard.</div>
          </div>
        </div>

        <div className="hiw-step stagger-4">
          <div className="hiw-num">3</div>
          <div className="hiw-text">
            <div className="hiw-title">Start running with your team</div>
            <div className="hiw-desc">Join a team of women just like you. No leaderboards — just encouragement and accountability.</div>
          </div>
        </div>
      </div>

      <div className="flex-1" />

      <button className="btn btn-primary stagger-5" onClick={() => navigate('/onboarding/trainers')}>
        Meet the Coaches
      </button>
    </div>
  )
}

// ──────────────────────────────────────────────
// Onboarding 3 — Meet the Trainers (trust)
// ──────────────────────────────────────────────

function TrainersScreen() {
  const navigate = useNavigate()
  return (
    <div className="screen">
      <div style={{ height: 24 }} />

      <h2 className="stagger-1">Trainers who care.</h2>
      <p className="mt-6 stagger-2">
        We work with elite coaches — from running specialists to rehab experts. You'll work with all of them.
      </p>

      <div className="trainer-scroll mt-24 stagger-3">
        {TRAINERS.map(t => (
          <div key={t.id} className="trainer-mini">
            <div className="trainer-mini-img">
              <img src={img(t.img, 200)} alt={t.name} />
            </div>
            <div className="trainer-mini-name">{t.name}</div>
            <div className="trainer-mini-role">{t.role}</div>
          </div>
        ))}
      </div>

      <div className="testimonial mt-24 stagger-4">
        <div className="testimonial-quote">
          "My coach keeps me accountable and motivated every single day. I've never felt this confident during my runs."
        </div>
        <div className="testimonial-author">Annika · 8 months with Femrun</div>
      </div>

      <div className="flex-1" />

      <button className="btn btn-primary stagger-5" onClick={() => navigate('/onboarding/goal')}>
        Let's Build Your Plan
      </button>
    </div>
  )
}

// ──────────────────────────────────────────────
// Quiz 1/4 — Goal
// ──────────────────────────────────────────────

const GOALS = [
  { id: '5k', icon: '👟', title: 'Complete my first 5K', subtitle: 'I want to cross a finish line' },
  { id: '10k', icon: '🎯', title: 'Run a 10K', subtitle: 'Ready for more distance' },
  { id: 'half', icon: '🏅', title: 'Half marathon', subtitle: 'The classic challenge' },
  { id: 'consistent', icon: '✨', title: 'Just stay consistent', subtitle: 'Build a running habit that sticks' },
]

function GoalScreen() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(null)

  return (
    <div className="screen">
      <div className="nav-header">
        <button className="back-btn" onClick={() => navigate(-1)}><ChevronLeft /></button>
        <div className="step-dots">
          <div className="step-dot active" />
          <div className="step-dot" />
          <div className="step-dot" />
          <div className="step-dot" />
        </div>
        <div style={{ width: 36 }} />
      </div>

      <h2>What's your goal?</h2>
      <p className="mt-6">Your plan will adapt to get you there.</p>

      <div className="flex flex-col gap-8 mt-24">
        {GOALS.map((g) => (
          <div key={g.id} className={`card card-selectable ${selected === g.id ? 'selected' : ''}`} onClick={() => setSelected(g.id)}>
            <div className="flex items-center gap-14">
              <span style={{ fontSize: 24, lineHeight: 1 }}>{g.icon}</span>
              <div className="flex-1">
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>{g.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{g.subtitle}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1" />

      <button className="btn btn-primary mt-24" disabled={!selected} onClick={() => navigate('/onboarding/experience')}>
        Continue
      </button>
    </div>
  )
}

// ──────────────────────────────────────────────
// Quiz 2/4 — Experience
// ──────────────────────────────────────────────

const LEVELS = [
  { id: 'new', icon: '🌱', title: "I'm new to running", subtitle: 'Little to no experience yet' },
  { id: 'some', icon: '🌿', title: 'I run sometimes', subtitle: 'A few times a month, nothing regular' },
  { id: 'regular', icon: '🌳', title: 'I run regularly', subtitle: '2+ times a week already' },
]

function ExperienceScreen() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(null)

  return (
    <div className="screen">
      <div className="nav-header">
        <button className="back-btn" onClick={() => navigate(-1)}><ChevronLeft /></button>
        <div className="step-dots">
          <div className="step-dot completed" />
          <div className="step-dot active" />
          <div className="step-dot" />
          <div className="step-dot" />
        </div>
        <div style={{ width: 36 }} />
      </div>

      <h2>Where are you starting?</h2>
      <p className="mt-6">We'll meet you where you are — no judgment.</p>

      <div className="flex flex-col gap-8 mt-24">
        {LEVELS.map((l) => (
          <div key={l.id} className={`card card-selectable ${selected === l.id ? 'selected' : ''}`} onClick={() => setSelected(l.id)}>
            <div className="flex items-center gap-14">
              <span style={{ fontSize: 24, lineHeight: 1 }}>{l.icon}</span>
              <div className="flex-1">
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>{l.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{l.subtitle}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1" />

      <button className="btn btn-primary mt-24" disabled={!selected} onClick={() => navigate('/onboarding/schedule')}>
        Continue
      </button>
    </div>
  )
}

// ──────────────────────────────────────────────
// Quiz 3/4 — Schedule
// ──────────────────────────────────────────────

function ScheduleScreen() {
  const navigate = useNavigate()
  const [days, setDays] = useState(null)
  const [time, setTime] = useState(null)

  return (
    <div className="screen">
      <div className="nav-header">
        <button className="back-btn" onClick={() => navigate(-1)}><ChevronLeft /></button>
        <div className="step-dots">
          <div className="step-dot completed" />
          <div className="step-dot completed" />
          <div className="step-dot active" />
          <div className="step-dot" />
        </div>
        <div style={{ width: 36 }} />
      </div>

      <h2>What fits your life?</h2>
      <p className="mt-6">Your plan adapts to you — not the other way around.</p>

      <div className="mt-32">
        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 12 }}>
          How many runs per week?
        </div>
        <div className="pill-row">
          {['2 days', '3 days', '4 days', '5 days'].map(d => (
            <button key={d} className={`pill ${days === d ? 'selected' : ''}`} onClick={() => setDays(d)}>{d}</button>
          ))}
        </div>
      </div>

      <div className="mt-32">
        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 12 }}>
          Best time to run?
        </div>
        <div className="pill-row">
          {['Morning', 'Midday', 'Evening', 'Flexible'].map(t => (
            <button key={t} className={`pill ${time === t ? 'selected' : ''}`} onClick={() => setTime(t)}>{t}</button>
          ))}
        </div>
      </div>

      <div className="flex-1" />

      <button className="btn btn-primary mt-24" disabled={!days || !time} onClick={() => navigate('/onboarding/challenges')}>
        Continue
      </button>
    </div>
  )
}

// ──────────────────────────────────────────────
// Quiz 4/4 — Challenges (multi-select)
// ──────────────────────────────────────────────

const CHALLENGES = [
  { id: 'consistent', label: "I can't stay consistent" },
  { id: 'time', label: "I don't have enough time" },
  { id: 'start', label: "I don't know where to start" },
  { id: 'injury', label: "I'm worried about injuries" },
  { id: 'alone', label: 'Running alone is boring' },
  { id: 'motivation', label: 'I lose motivation quickly' },
]

function ChallengesScreen() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState([])

  const toggle = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  return (
    <div className="screen">
      <div className="nav-header">
        <button className="back-btn" onClick={() => navigate(-1)}><ChevronLeft /></button>
        <div className="step-dots">
          <div className="step-dot completed" />
          <div className="step-dot completed" />
          <div className="step-dot completed" />
          <div className="step-dot active" />
        </div>
        <div style={{ width: 36 }} />
      </div>

      <h2>What gets in the way?</h2>
      <p className="mt-6">Your plan and team will help with these.</p>

      <div className="flex flex-col gap-8 mt-24">
        {CHALLENGES.map(c => (
          <div key={c.id} className={`card-multi ${selected.includes(c.id) ? 'selected' : ''}`} onClick={() => toggle(c.id)}>
            <div className="card-multi-check">
              {selected.includes(c.id) && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
            <span style={{ fontSize: 15, color: 'var(--text)' }}>{c.label}</span>
          </div>
        ))}
      </div>

      <div className="flex-1" />

      <button className="btn btn-primary mt-24" disabled={selected.length === 0} onClick={() => navigate('/onboarding/connect')}>
        Continue
      </button>
    </div>
  )
}

// ──────────────────────────────────────────────
// Onboarding — Connect Devices (Apple Health, etc)
// ──────────────────────────────────────────────

const DEVICES = [
  { id: 'apple', name: 'Apple Health', icon: '❤️', desc: 'Sync runs, heart rate, and more' },
  { id: 'garmin', name: 'Garmin', icon: '⌚', desc: 'Connect your Garmin watch' },
  { id: 'strava', name: 'Strava', icon: '🟠', desc: 'Import your activities' },
]

function ConnectScreen() {
  const navigate = useNavigate()
  const [connected, setConnected] = useState([])

  const toggleConnect = (id) => {
    setConnected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  return (
    <div className="screen">
      <div className="nav-header">
        <button className="back-btn" onClick={() => navigate(-1)}><ChevronLeft /></button>
        <div style={{ width: 36 }} />
        <div style={{ width: 36 }} />
      </div>

      <h2>Connect your devices</h2>
      <p className="mt-6">So your runs sync automatically and your plan stays up to date.</p>

      <div className="flex flex-col gap-12 mt-24">
        {DEVICES.map(d => (
          <div
            key={d.id}
            className={`card card-selectable ${connected.includes(d.id) ? 'selected' : ''}`}
            onClick={() => toggleConnect(d.id)}
            style={{ cursor: 'pointer' }}
          >
            <div className="flex items-center gap-14">
              <span style={{ fontSize: 28, lineHeight: 1 }}>{d.icon}</span>
              <div className="flex-1">
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>{d.name}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{d.desc}</div>
              </div>
              {connected.includes(d.id) ? (
                <div style={{ color: 'var(--success)', fontSize: 13, fontWeight: 600 }}>Connected</div>
              ) : (
                <div style={{ color: 'var(--accent)', fontSize: 13, fontWeight: 600 }}>Connect</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1" />

      <button className="btn btn-primary mt-24" onClick={() => navigate('/onboarding/loading')}>
        {connected.length > 0 ? 'Find my coach and team' : 'Skip for now'}
      </button>
      {connected.length === 0 && (
        <p className="text-footnote text-center mt-12" style={{ color: 'var(--text-tertiary)' }}>
          You can connect devices later in settings.
        </p>
      )}
    </div>
  )
}

// ──────────────────────────────────────────────
// Onboarding — Loading Screen (fake build)
// ──────────────────────────────────────────────

const LOADER_STEPS = [
  'Analysing your goals...',
  'Matching you with a coach...',
  'Creating your weekly schedule...',
  'Setting up your team...',
]

const LOADER_REVIEWS = [
  { quote: "I just needed someone to tell me what to run and when. This made it simple.", name: 'Emily', detail: '6 months with Femrun', img: IMG.katie },
  { quote: "My coach keeps me accountable every single day. I've never felt this confident.", name: 'Annika', detail: '8 months with Femrun', img: IMG.brianna },
  { quote: "The team makes all the difference. I actually look forward to running now.", name: 'Sarah', detail: '4 months with Femrun', img: IMG.megan },
  { quote: "I went from couch to 5K in 7 weeks. The plan just worked.", name: 'Jess', detail: '3 months with Femrun', img: IMG.taylor },
]

function LoadingScreen() {
  const navigate = useNavigate()
  const [visible, setVisible] = useState([])
  const [done, setDone] = useState([])
  const [reviewIdx, setReviewIdx] = useState(0)

  useEffect(() => {
    const timers = []
    LOADER_STEPS.forEach((_, i) => {
      timers.push(setTimeout(() => setVisible(v => [...v, i]), i * 2400))
      timers.push(setTimeout(() => setDone(d => [...d, i]), i * 2400 + 2000))
    })
    timers.push(setTimeout(() => navigate('/onboarding/match'), LOADER_STEPS.length * 2400 + 800))
    return () => timers.forEach(clearTimeout)
  }, [navigate])

  useEffect(() => {
    const interval = setInterval(() => {
      setReviewIdx(i => (i + 1) % LOADER_REVIEWS.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  const review = LOADER_REVIEWS[reviewIdx]

  return (
    <div className="screen loader-screen">
      <div>
        <div className="loader-spinner" />
        <div className="loader-heading">Building your plan...</div>
        <div className="loader-sub">This will only take a moment.</div>

        <div className="loader-steps">
          {LOADER_STEPS.map((step, i) => (
            <div key={i} className={`loader-step ${visible.includes(i) ? 'visible' : ''} ${done.includes(i) ? 'done' : ''}`}>
              <div className="loader-step-check">
                {done.includes(i) && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
              <span className="loader-step-label">{step}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="loader-review" key={reviewIdx}>
        <div className="loader-review-avatar">
          <img src={img(review.img, 80)} alt={review.name} />
        </div>
        <div className="loader-review-quote">"{review.quote}"</div>
        <div className="loader-review-author">{review.name} · {review.detail}</div>
      </div>
    </div>
  )
}

// ──────────────────────────────────────────────
// Onboarding — Match Result (Coach + Team)
// ──────────────────────────────────────────────

function MatchScreen() {
  const navigate = useNavigate()

  return (
    <div className="screen">
      <div style={{ height: 8 }} />

      <div className="text-center stagger-1">
        <div style={{ fontSize: 24, marginBottom: 8 }}>✨</div>
        <h2>We found your match</h2>
        <p className="text-callout" style={{ marginTop: 6 }}>
          A coach who adapts to you. A team that has your back.
        </p>
      </div>

      <div className="card stagger-2" style={{ marginTop: 24 }}>
        <div className="flex items-center gap-12">
          <div className="avatar avatar-ring">
            <img src={img(IMG.erin, 80)} alt="Erin Callahan" />
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>Erin Callahan</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
              Running Coach · First Mile
            </div>
          </div>
        </div>
        <div className="coach-meta" style={{ marginTop: 10 }}>
          <span className="coach-meta-tag">Adapts weekly</span>
          <span className="coach-meta-tag">Check-ins</span>
          <span className="coach-meta-tag">No guilt</span>
        </div>
      </div>

      <div className="card stagger-3" style={{ marginTop: 14, background: 'var(--surface)', border: 'none' }}>
        <div style={{ fontSize: 14, fontWeight: 650, color: 'var(--text)' }}>Your team</div>
        <div className="text-callout" style={{ marginTop: 4 }}>
          First Mile
        </div>
        <div className="text-footnote" style={{ marginTop: 6 }}>
          Support and accountability. No leaderboards.
        </div>
      </div>

      <div className="card stagger-4" style={{ marginTop: 14 }}>
        <div className="text-caption">Preview</div>
        <div style={{ fontSize: 16, fontWeight: 650, color: 'var(--text)', marginTop: 4 }}>Recent posts</div>

        <div className="mt-12" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="mini-post">
            <div className="mini-post-title">Ava</div>
            <div className="mini-post-body">10 minute walk during baby nap. Counting it.</div>
          </div>
          <div className="mini-post">
            <div className="mini-post-title">Mia</div>
            <div className="mini-post-body">Missed yesterday. Did the short option today. No guilt.</div>
          </div>
          <div className="mini-post">
            <div className="mini-post-title">Coach Erin</div>
            <div className="mini-post-body" style={{ fontStyle: 'italic' }}>
              "If you miss a day, you didn’t fail. Pick the smallest thing you can do today."
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1" />

      <button className="btn btn-primary stagger-5" onClick={() => navigate('/onboarding/paywall')}>
        Continue
      </button>
      <button className="btn btn-ghost mt-8 stagger-6" onClick={() => navigate('/onboarding/goal')}>
        Edit answers
      </button>
    </div>
  )
}

// ──────────────────────────────────────────────
// Onboarding — Plan Preview + Paywall
// ──────────────────────────────────────────────

const PAYWALL_BENEFITS = [
  'Personalised weekly plan from your coach',
  'Direct messaging with your coach',
  'Team challenges and support',
  'On-demand workouts and mobility sessions',
  'Weekly check-ins that adapt your plan',
]

function PaywallScreen() {
  const navigate = useNavigate()

  return (
    <div className="screen">
      <div style={{ height: 8 }} />

      {/* Header */}
      <div className="text-center stagger-1">
        <div style={{ fontSize: 24, marginBottom: 8 }}>✨</div>
        <h2>Your plan is ready</h2>
        <p className="text-callout" style={{ marginTop: 6 }}>
          Built by your coach. It adapts when life happens.
        </p>
      </div>

      {/* Coach card (condensed) */}
      <div className="card stagger-2" style={{ marginTop: 24 }}>
        <div className="flex items-center gap-12">
          <div className="avatar avatar-ring">
            <img src={img(IMG.erin, 80)} alt="Erin Callahan" />
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>Erin Callahan</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>Running Coach · First Mile</div>
          </div>
        </div>
        <div className="coach-meta" style={{ marginTop: 10 }}>
          <span className="coach-meta-tag">8 weeks</span>
          <span className="coach-meta-tag">3 runs/week</span>
          <span className="coach-meta-tag">Beginner friendly</span>
        </div>
      </div>

      {/* Actual plan preview with blur overlay */}
      <div className="plan-preview stagger-3" style={{ marginTop: 28 }}>
        <div className="plan-preview-content">
          {/* Header */}
          <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
            <div>
              <div className="overline" style={{ marginBottom: 4 }}>FIRST MILE</div>
              <div className="text-footnote">Week 1 of 8 · Feb 9–15</div>
            </div>
            <div className="avatar">
              <img src={img(IMG.erin, 80)} alt="Coach" />
            </div>
          </div>

          {/* Focus card */}
          <div className="card" style={{ background: 'var(--surface)', border: 'none', marginBottom: 16 }}>
            <div className="flex items-start justify-between">
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Your focus</div>
                <div className="text-callout" style={{ marginTop: 4 }}>Build consistency · 3 sessions</div>
              </div>
              <div className="mini-progress">
                <div className="mini-progress-value">0/3</div>
                <div className="mini-progress-label">done</div>
              </div>
            </div>
            <div className="progress-track" style={{ height: 5, marginTop: 12 }}>
              <div className="progress-fill" style={{ width: '0%' }} />
            </div>
          </div>

          {/* Day pills */}
          <div className="week-strip" style={{ marginBottom: 16 }}>
            {[
              { key: 'Mon', date: '9', status: 'upcoming' },
              { key: 'Tue', date: '10', status: 'rest' },
              { key: 'Wed', date: '11', status: 'upcoming' },
              { key: 'Thu', date: '12', status: 'rest' },
              { key: 'Fri', date: '13', status: 'upcoming' },
              { key: 'Sat', date: '14', status: 'team' },
              { key: 'Sun', date: '15', status: 'rest' },
            ].map(d => (
              <DayPill key={d.key} d={d} selected={d.key === 'Mon'} onClick={() => {}} />
            ))}
          </div>

          {/* Selected day detail */}
          <div style={{ marginBottom: 12 }}>
            <div className="text-caption">Selected</div>
            <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--text)' }}>Easy Run</div>
            <div className="text-footnote" style={{ marginTop: 2 }}>20 min · RPE 4</div>
          </div>

          <div className="card">
            <div className="text-callout">A gentle start — keep the effort conversational so next week feels doable.</div>
            <button className="btn btn-primary" style={{ marginTop: 16 }}>Start Run</button>
          </div>

          {/* Coach message (partially visible) */}
          <div className="coach-card" style={{ marginTop: 16 }}>
            <div className="flex items-center gap-10" style={{ marginBottom: 8 }}>
              <div className="avatar avatar-sm">
                <img src={img(IMG.erin, 64)} alt="Erin" />
              </div>
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Coach Erin</span>
            </div>
            <p className="text-callout">
              "Welcome to Week 1! We're starting easy — just show up and move."
            </p>
          </div>
        </div>

        <div className="plan-preview-blur" />
      </div>

      {/* Benefits */}
      <div className="paywall-section-title" style={{ marginTop: 28, marginBottom: 14 }}>What's included</div>
      <div className="paywall-benefits stagger-4">
        {PAYWALL_BENEFITS.map((b, i) => (
          <div key={i} className="paywall-benefit">
            <div className="paywall-benefit-check">
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path d="M1 4L3.5 6.5L9 1" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span>{b}</span>
          </div>
        ))}
      </div>

      {/* Pricing + CTA grouped */}
      <div className="paywall-price-card stagger-5" style={{ marginTop: 28 }}>
        <div className="paywall-price-label">Try your first month</div>
        <div className="paywall-price-row">
          <span className="paywall-original">$40</span>
          <span className="paywall-current">$29.99</span>
          <span className="paywall-period">/month</span>
        </div>
        <div className="paywall-cancel">Cancel anytime · No commitment</div>
      </div>

      <button className="btn btn-primary stagger-6" style={{ marginTop: 16 }} onClick={() => navigate('/home')}>
        Start Your Plan — $29.99
      </button>
      <button className="btn btn-ghost" style={{ marginTop: 6, fontSize: 13 }} onClick={() => navigate('/home')}>
        Restore purchase
      </button>
    </div>
  )
}

// ──────────────────────────────────────────────
// Home Screen (with Today / On-demand tabs)
// ──────────────────────────────────────────────

function WaveformBars({ played = 8, total = 24 }) {
  const heights = [4,8,14,10,18,8,12,20,6,16,10,14,8,18,6,12,20,8,14,10,6,16,8,12]
  return (
    <div className="waveform">
      {heights.slice(0, total).map((h, i) => (
        <div key={i} className={`waveform-bar ${i < played ? 'played' : ''}`} style={{ height: h }} />
      ))}
    </div>
  )
}

const SESSIONS = [
  { id: 1, title: '10 min reset', category: 'Breathwork', duration: '10 min', color: '#F0E8EC', coach: IMG.megan },
  { id: 2, title: "Runner's yoga", category: 'Flexibility', duration: '20 min', color: '#E8ECF0', coach: IMG.katie },
  { id: 3, title: 'Core strength', category: 'Strength', duration: '15 min', color: '#EDE8F0', coach: IMG.brianna },
  { id: 4, title: 'Hip mobility', category: 'Mobility', duration: '12 min', color: '#F0EDE8', coach: IMG.chris },
  { id: 5, title: 'Full body', category: 'Strength', duration: '25 min', color: '#E8F0EC', coach: IMG.matt },
  { id: 6, title: 'Cool down', category: 'Recovery', duration: '8 min', color: '#F0E8E8', coach: IMG.erin },
]

function HomeScreen() {
  const navigate = useNavigate()

  return (
    <div className="screen screen-padded-bottom">
      <div className="flex items-center justify-between mb-24">
        <div>
          <div className="overline mb-4">FIRST MILE</div>
          <div className="text-footnote">Week 2 of 8</div>
        </div>
        <div className="avatar">
          <img src={img(IMG.erin, 80)} alt="Coach" />
        </div>
      </div>

      {/* Coach message */}
      <div className="coach-card stagger-1">
        <div className="flex items-center gap-10 mb-8">
          <div className="avatar avatar-sm">
            <img src={img(IMG.erin, 64)} alt="Erin" />
          </div>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Coach Erin</span>
        </div>
        <p className="text-callout">
          "Week 2! You made it past the hardest part. This week we go a little longer."
        </p>
        <div className="audio-player">
          <button className="play-btn">
            <svg width="10" height="12" viewBox="0 0 12 14" fill="none">
              <path d="M1 1.5v11l10-5.5L1 1.5z" fill="white"/>
            </svg>
          </button>
          <WaveformBars played={8} total={24} />
          <span className="audio-time">0:42</span>
        </div>
      </div>

      {/* Compact team challenge */}
      <div className="team-challenge-compact mt-20 stagger-2" onClick={() => navigate('/team')}>
        <div className="team-challenge-compact-top">
          <div className="team-challenge-compact-info">
            <div className="team-challenge-compact-title">32/50 team runs this week</div>
            <div className="team-challenge-compact-meta">You've done 2 runs · 3 days left</div>
          </div>
          <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
            <path d="M1 1l5 5-5 5" stroke="var(--text-tertiary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="team-challenge-compact-bar">
          <div className="team-challenge-compact-fill" style={{ width: '64%' }} />
        </div>
      </div>

      {/* This Week */}
      <div className="section-label mt-24 mb-12">This Week</div>

      <div className="schedule-list stagger-2">
        <div className="schedule-item">
          <span className="schedule-day">Mon</span>
          <div className="schedule-info">
            <div className="schedule-title">Easy Run</div>
            <div className="schedule-meta">20 min</div>
          </div>
          <div className="check-circle">
            <svg width="10" height="8" viewBox="0 0 12 10" fill="none">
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
            <path d="M1 1l5 5-5 5" stroke="var(--text-tertiary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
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

      {/* Weekly check-in prompt */}
      <div className="checkin-prompt mt-16 stagger-3" onClick={() => navigate('/checkin')}>
        <span className="checkin-prompt-icon">📋</span>
        <div className="checkin-prompt-text">
          <div className="checkin-prompt-title">Week 1 complete! How did it go?</div>
          <div className="checkin-prompt-desc">Tell your coach so she can adjust your plan.</div>
        </div>
        <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
          <path d="M1 1l5 5-5 5" stroke="var(--text-tertiary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      {/* Team Run card */}
      <div className="live-card mt-16 stagger-4" onClick={() => navigate('/live')}>
        <div className="flex items-center gap-8 mb-8">
          <span className="live-badge"><span className="live-dot" /> LIVE</span>
          <span className="text-caption" style={{ fontWeight: 600 }}>Saturday 7:00 AM</span>
        </div>
        <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text)' }}>Team Run — 2km Together</div>
        <div className="flex items-center justify-between mt-12">
          <span className="text-footnote">52 teammates going</span>
          <button className="rsvp-btn" onClick={e => e.stopPropagation()}>
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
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
// Plan Screen
// ──────────────────────────────────────────────

const WEEK = {
  label: 'Week 2 of 8',
  range: 'Feb 16–22',
  focus: 'Build consistency · 3 sessions',
  days: [
    { key: 'Mon', date: '16', title: 'Easy Run', meta: '20 min · RPE 4', status: 'done' },
    { key: 'Tue', date: '17', title: 'Recovery', meta: 'Optional mobility', status: 'rest' },
    { key: 'Wed', date: '18', title: 'Walk/Run', meta: '25 min · intervals', status: 'today' },
    { key: 'Thu', date: '19', title: 'Recovery', meta: 'Stretch + breathe', status: 'rest' },
    { key: 'Fri', date: '20', title: 'Easy Run', meta: '22 min · relaxed', status: 'upcoming' },
    { key: 'Sat', date: '21', title: 'Team Run', meta: '2km · 7:00 AM', status: 'team' },
    { key: 'Sun', date: '22', title: 'Rest', meta: 'Off day', status: 'rest' },
  ]
}

function DayPill({ d, selected, onClick }) {
  const tone = { done: 'day-pill-done', today: 'day-pill-today', upcoming: 'day-pill-upcoming', rest: 'day-pill-rest', team: 'day-pill-team' }[d.status] || ''
  return (
    <button className={`day-pill ${tone} ${selected ? 'selected' : ''}`} onClick={onClick}>
      <span className="day-pill-dow">{d.key}</span>
      <span className="day-pill-date">{d.date}</span>
      <div className="day-pill-dot" />
    </button>
  )
}

// Habit calendar data for February 2026
const HABIT_DAYS = (() => {
  const data = []
  const startDow = 6 // Feb 1 2026 = Sunday, grid starts Mon so 6 blank cells
  for (let i = 0; i < startDow; i++) data.push({ day: null })
  const states = [
    'completed','rest','completed','rest','completed','completed','rest', // w1
    'completed','rest','completed','rest','partial','rest','rest',       // w2
    'completed','rest','today','rest','future','future','future',       // w3 (18 = today)
    'future','future','future','future','future','future','future',     // w4
  ]
  for (let d = 1; d <= 28; d++) {
    data.push({ day: d, status: states[d - 1] || 'future' })
  }
  return data
})()

function HabitCalendar() {
  return (
    <div>
      <div className="habit-header">
        <div className="habit-month">February 2026</div>
        <div className="habit-nav">
          <button className="habit-nav-btn">
            <svg width="8" height="12" viewBox="0 0 8 12" fill="none"><path d="M7 1L2 6l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button className="habit-nav-btn">
            <svg width="8" height="12" viewBox="0 0 8 12" fill="none"><path d="M1 1l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>

      <div className="habit-dow-row">
        {['M','T','W','T','F','S','S'].map((d, i) => <div key={i} className="habit-dow">{d}</div>)}
      </div>

      <div className="habit-grid">
        {HABIT_DAYS.map((d, i) => {
          if (!d.day) return <div key={i} />
          const cls = d.status === 'today' ? 'today-marker' : (d.status || '')
          return <div key={i} className={`habit-day ${cls}`}>{d.day}</div>
        })}
      </div>

      <div className="habit-legend">
        <div className="habit-legend-item">
          <div className="habit-legend-dot" style={{ background: 'var(--accent)' }} />
          Done
        </div>
        <div className="habit-legend-item">
          <div className="habit-legend-dot" style={{ background: 'var(--accent-soft)', border: '1px solid var(--accent-medium)' }} />
          Partial
        </div>
        <div className="habit-legend-item">
          <div className="habit-legend-dot" style={{ background: 'transparent', border: '1.5px solid var(--divider)' }} />
          Rest
        </div>
      </div>
    </div>
  )
}

function PlanScreen() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('week')
  const [selectedKey, setSelectedKey] = useState('Wed')
  const selected = WEEK.days.find(d => d.key === selectedKey) || WEEK.days[2]
  const progressDone = WEEK.days.filter(d => d.status === 'done').length

  const detailText = (() => {
    if (selected.status === 'rest') return 'Recovery day. If you feel restless, try 8 minutes of light mobility.'
    if (selected.status === 'done') return 'Done! Your plan adapts from consistency, not perfection.'
    if (selected.status === 'team') return 'Social support, not performance. Show up and keep it conversational.'
    return 'A gentle progression — keep the effort easy so next week feels doable.'
  })()

  return (
    <div className="screen screen-padded-bottom">
      <div className="flex items-center justify-between mb-16">
        <div>
          <div className="overline mb-4">FIRST MILE</div>
          <div className="text-footnote">{WEEK.label} · {WEEK.range}</div>
        </div>
        <div className="avatar">
          <img src={img(IMG.erin, 80)} alt="Coach" />
        </div>
      </div>

      <div className="home-tabs mb-20">
        <button className={`home-tab ${tab === 'week' ? 'active' : ''}`} onClick={() => setTab('week')}>This Week</button>
        <button className={`home-tab ${tab === 'progress' ? 'active' : ''}`} onClick={() => setTab('progress')}>Progress</button>
      </div>

      {tab === 'week' ? (
        <>
          <div className="card stagger-1" style={{ background: 'var(--surface)', border: 'none' }}>
            <div className="flex items-start justify-between">
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Your focus</div>
                <div className="text-callout mt-4">{WEEK.focus}</div>
              </div>
              <div className="mini-progress">
                <div className="mini-progress-value">{progressDone}/3</div>
                <div className="mini-progress-label">done</div>
              </div>
            </div>
            <div className="progress-track mt-12" style={{ height: 5 }}>
              <div className="progress-fill" style={{ width: `${Math.round((progressDone / 3) * 100)}%` }} />
            </div>
          </div>

          <div className="week-strip mt-20 stagger-2">
            {WEEK.days.map(d => (
              <DayPill key={d.key} d={d} selected={d.key === selectedKey} onClick={() => setSelectedKey(d.key)} />
            ))}
          </div>

          <div className="mt-20 stagger-3">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="text-caption">Selected</div>
                <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--text)' }}>{selected.title}</div>
                <div className="text-footnote mt-2">{selected.meta}</div>
              </div>
              {selected.status === 'today' && <span className="today-chip">Today</span>}
              {selected.status === 'team' && <span className="team-chip">Team</span>}
              {selected.status === 'done' && <span className="done-chip">Done</span>}
            </div>

            <div className="card">
              <div className="text-callout">{detailText}</div>
              {selected.status === 'today' && (
                <button className="btn btn-primary mt-16" onClick={() => navigate('/live')}>Start Run</button>
              )}
              {selected.status !== 'today' && selected.status !== 'done' && (
                <button className="btn btn-secondary mt-16" onClick={() => navigate('/home')}>Go to Today</button>
              )}
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Streak */}
          <div className="stagger-1">
            <div className="streak-row">
              <div className="streak-main">
                <span className="streak-icon">🔥</span>
                <div>
                  <div className="streak-value">12</div>
                  <div className="streak-unit">day streak</div>
                </div>
              </div>
              <div className="streak-best">Best: <strong>21 days</strong></div>
            </div>
          </div>

          {/* Summary stats */}
          <div className="summary-stats mt-20 stagger-2">
            <div className="summary-stat">
              <div className="summary-stat-value">9</div>
              <div className="summary-stat-label">Runs</div>
            </div>
            <div className="summary-stat">
              <div className="summary-stat-value">18.4</div>
              <div className="summary-stat-label">km</div>
            </div>
            <div className="summary-stat">
              <div className="summary-stat-value">78%</div>
              <div className="summary-stat-label">Done</div>
            </div>
          </div>

          {/* Habit calendar */}
          <div className="mt-24 stagger-3">
            <HabitCalendar />
          </div>

          {/* Week-over-week */}
          <div className="section-label mt-24 mb-12">Week over Week</div>
          <div className="week-compare stagger-4">
            <div className="week-compare-card">
              <div className="week-compare-label">This week</div>
              <div className="week-compare-row">
                <span className="week-compare-metric">Runs</span>
                <span className="week-compare-value">1/3</span>
              </div>
              <div className="week-compare-row">
                <span className="week-compare-metric">Distance</span>
                <span className="week-compare-value">2.1 km</span>
              </div>
              <div className="week-compare-row">
                <span className="week-compare-metric">Time</span>
                <span className="week-compare-value">20 min</span>
              </div>
            </div>
            <div className="week-compare-card">
              <div className="week-compare-label">Last week</div>
              <div className="week-compare-row">
                <span className="week-compare-metric">Runs</span>
                <span className="week-compare-value">3/3</span>
              </div>
              <div className="week-compare-row">
                <span className="week-compare-metric">Distance</span>
                <span className="week-compare-value">5.1 km</span>
              </div>
              <div className="week-compare-row">
                <span className="week-compare-metric">Time</span>
                <span className="week-compare-value">62 min</span>
              </div>
              <div className="delta delta-up">
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M4 1v6M1 4l3-3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                +0.8 km vs prior
              </div>
            </div>
          </div>

          {/* Weekly check-in prompt */}
          <div className="checkin-prompt mt-24 stagger-5" onClick={() => navigate('/checkin')}>
            <span className="checkin-prompt-icon">📋</span>
            <div className="checkin-prompt-text">
              <div className="checkin-prompt-title">Week 1 is done! How did it go?</div>
              <div className="checkin-prompt-desc">Your coach will adjust next week based on your feedback.</div>
            </div>
            <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
              <path d="M1 1l5 5-5 5" stroke="var(--text-tertiary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </>
      )}

      <TabBar active="plan" />
    </div>
  )
}

// ──────────────────────────────────────────────
// Team Screen (formerly Community)
// ──────────────────────────────────────────────

const SQUAD_MEMBERS = [
  { id: 1, name: 'You', img: IMG.taylor, runs: 2 },
  { id: 2, name: 'Ava', img: IMG.katie, runs: 3 },
  { id: 3, name: 'Mia', img: IMG.brianna, runs: 2 },
  { id: 4, name: 'Emma', img: IMG.megan, runs: 1 },
  { id: 5, name: 'Naomi', img: IMG.matt, runs: 2 },
]

function TeamScreen() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('squad')

  return (
    <div className="screen screen-padded-bottom">
      <div className="flex items-center justify-between mb-16">
        <div>
          <h2>Your Team</h2>
          <div className="text-footnote mt-4">First Mile</div>
        </div>
        <div className="avatar avatar-ring">
          <img src={img(IMG.erin, 80)} alt="Coach Erin" />
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="home-tabs mb-16">
        <button className={`home-tab ${tab === 'squad' ? 'active' : ''}`} onClick={() => setTab('squad')}>Your Squad</button>
        <button className={`home-tab ${tab === 'feed' ? 'active' : ''}`} onClick={() => setTab('feed')}>Run Feed</button>
      </div>

      {tab === 'squad' ? (
        <div className="flex flex-col gap-16">
          {/* Live/Upcoming Team Event */}
          <div className="card stagger-1" style={{ background: 'linear-gradient(135deg, var(--surface) 0%, var(--card) 100%)', border: '1px solid var(--accent-medium)' }}>
            <div className="flex items-center gap-8 mb-8">
              <span className="live-badge">
                <span className="live-dot" />
                UPCOMING
              </span>
              <span className="text-footnote" style={{ fontWeight: 600 }}>Saturday 7:00 AM</span>
            </div>
            <div style={{ fontSize: 17, fontWeight: 650, color: 'var(--text)' }}>Team Run — 2km Together</div>
            <div className="text-footnote mt-6">Run at the same time as your squad. Share your progress live.</div>
            
            <div className="flex items-center gap-8 mt-12">
              <div className="squad-going">
                {SQUAD_MEMBERS.slice(0, 3).map((m, i) => (
                  <div key={m.id} className="squad-going-avatar" style={{ marginLeft: i > 0 ? -8 : 0 }}>
                    <img src={img(m.img, 48)} alt={m.name} />
                  </div>
                ))}
              </div>
              <div className="text-footnote">4 of 5 squad members going</div>
            </div>

            <div className="flex gap-10 mt-16">
              <button className="btn btn-primary" style={{ flex: 1 }}>I'm in</button>
              <button className="btn btn-secondary" style={{ flex: 1 }}>Maybe</button>
            </div>
          </div>

          {/* Squad card */}
          <div className="card stagger-2">
            <div className="flex items-center justify-between mb-12">
              <div style={{ fontSize: 14, fontWeight: 650, color: 'var(--text)' }}>Your Squad</div>
              <div className="text-footnote">5 women · Week 2</div>
            </div>
            
            <div className="squad-avatars">
              {SQUAD_MEMBERS.map(m => (
                <div key={m.id} className="squad-member">
                  <div className="avatar">
                    <img src={img(m.img, 80)} alt={m.name} />
                  </div>
                  <div className="squad-member-name">{m.name}</div>
                  <div className="squad-member-runs">{m.runs} runs</div>
                </div>
              ))}
            </div>

            <div className="squad-progress mt-16">
              <div className="flex items-center justify-between mb-6">
                <div className="text-footnote">Squad goal: 15 runs this week</div>
                <div className="text-footnote" style={{ color: 'var(--accent)' }}>10/15</div>
              </div>
              <div className="progress-track" style={{ height: 6 }}>
                <div className="progress-fill" style={{ width: '67%' }} />
              </div>
            </div>
          </div>

          {/* Squad chat preview */}
          <div className="card stagger-3" onClick={() => navigate('/chat')} style={{ cursor: 'pointer' }}>
            <div className="flex items-center justify-between mb-12">
              <div style={{ fontSize: 14, fontWeight: 650, color: 'var(--text)' }}>Squad Chat</div>
              <div className="unread-badge">3 new</div>
            </div>
            
            <div className="chat-preview">
              <div className="chat-preview-msg">
                <span className="chat-preview-name">Ava:</span> Just finished my run! 🏃‍♀️
              </div>
              <div className="chat-preview-msg">
                <span className="chat-preview-name">Emma:</span> Amazing!! I'm going out in 10
              </div>
              <div className="chat-preview-msg">
                <span className="chat-preview-name">Mia:</span> You got this 💚
              </div>
            </div>

            <div className="flex items-center justify-between mt-12">
              <div className="text-footnote" style={{ color: 'var(--text-tertiary)' }}>Tap to open chat</div>
              <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
                <path d="M1 1l5 5-5 5" stroke="var(--text-tertiary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          {/* Invite friends */}
          <div className="card stagger-4" style={{ background: 'var(--accent-soft)', border: '1px solid var(--accent-medium)' }}>
            <div className="flex items-center gap-12">
              <div style={{ fontSize: 28 }}>👋</div>
              <div className="flex-1">
                <div style={{ fontSize: 14, fontWeight: 650, color: 'var(--text)' }}>Invite a friend</div>
                <div className="text-footnote mt-2">Running is better with friends. Add someone to your squad.</div>
              </div>
            </div>
            <button className="btn btn-primary mt-12">Send Invite</button>
          </div>

          {/* Coach message */}
          <div className="coach-card stagger-5">
            <div className="flex items-center gap-10 mb-8">
              <div className="avatar avatar-sm avatar-ring">
                <img src={img(IMG.erin, 64)} alt="Coach Erin" />
              </div>
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Coach Erin</span>
            </div>
            <p className="text-callout" style={{ fontStyle: 'italic' }}>
              "Your squad is here to support you. Share your runs, cheer each other on, and remember: showing up is what matters."
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-10">
          {/* Run completion posts - auto-shared */}
          <div className="activity-card stagger-1">
            <div className="activity-header">
              <div className="avatar">
                <img src={img(IMG.katie, 80)} alt="Ava" />
              </div>
              <div className="activity-content">
                <div className="flex items-center gap-8">
                  <div className="activity-name">Ava</div>
                  <span className="run-badge">completed a run</span>
                </div>
                <div className="run-stats-card">
                  <div className="run-stat">
                    <div className="run-stat-value">25 min</div>
                    <div className="run-stat-label">Time</div>
                  </div>
                  <div className="run-stat">
                    <div className="run-stat-value">3.2 km</div>
                    <div className="run-stat-label">Distance</div>
                  </div>
                  <div className="run-stat">
                    <div className="run-stat-value">7:48</div>
                    <div className="run-stat-label">/km</div>
                  </div>
                </div>
                <div className="activity-text mt-8">Morning run done! Felt good today.</div>
                <div className="activity-time">5 min ago</div>
                <div className="reaction-row">
                  <button className="reaction">💚 12</button>
                  <button className="reaction">🔥 4</button>
                </div>
              </div>
            </div>
          </div>

          <div className="activity-card stagger-2">
            <div className="activity-header">
              <div className="avatar">
                <img src={img(IMG.brianna, 80)} alt="Mia" />
              </div>
              <div className="activity-content">
                <div className="flex items-center gap-8">
                  <div className="activity-name">Mia</div>
                  <span className="run-badge">completed a run</span>
                </div>
                <div className="run-stats-card">
                  <div className="run-stat">
                    <div className="run-stat-value">20 min</div>
                    <div className="run-stat-label">Time</div>
                  </div>
                  <div className="run-stat">
                    <div className="run-stat-value">2.1 km</div>
                    <div className="run-stat-label">Distance</div>
                  </div>
                  <div className="run-stat">
                    <div className="run-stat-value">9:31</div>
                    <div className="run-stat-label">/km</div>
                  </div>
                </div>
                <div className="activity-text mt-8">Short one today but I showed up!</div>
                <div className="activity-time">32 min ago</div>
                <div className="reaction-row">
                  <button className="reaction">💚 8</button>
                  <button className="reaction">👏 3</button>
                </div>
              </div>
            </div>
          </div>

          <div className="activity-card stagger-3">
            <div className="activity-header">
              <div className="avatar">
                <img src={img(IMG.megan, 80)} alt="Emma" />
              </div>
              <div className="activity-content">
                <div className="flex items-center gap-8">
                  <div className="activity-name">Emma</div>
                  <span className="run-badge">completed a run</span>
                </div>
                <div className="run-stats-card">
                  <div className="run-stat">
                    <div className="run-stat-value">35 min</div>
                    <div className="run-stat-label">Time</div>
                  </div>
                  <div className="run-stat">
                    <div className="run-stat-value">4.5 km</div>
                    <div className="run-stat-label">Distance</div>
                  </div>
                  <div className="run-stat">
                    <div className="run-stat-value">7:47</div>
                    <div className="run-stat-label">/km</div>
                  </div>
                </div>
                <div className="activity-text mt-8">Long run done! Week 2 in the bag 🎉</div>
                <div className="post-image mt-8">
                  <img src={img(IMG.hero, 400)} alt="Run route" />
                </div>
                <div className="activity-time">1 hr ago</div>
                <div className="reaction-row">
                  <button className="reaction">💚 24</button>
                  <button className="reaction">🔥 9</button>
                </div>
              </div>
            </div>
          </div>

          <div className="activity-card stagger-4">
            <div className="activity-header">
              <div className="avatar">
                <img src={img(IMG.taylor, 80)} alt="Naomi" />
              </div>
              <div className="activity-content">
                <div className="flex items-center gap-8">
                  <div className="activity-name">Naomi</div>
                  <span className="run-badge" style={{ background: 'var(--accent-soft)', color: 'var(--text)' }}>10 min walk</span>
                </div>
                <div className="activity-text mt-8">Kids were sick, did what I could. Still counts.</div>
                <div className="activity-time">2 hr ago</div>
                <div className="reaction-row">
                  <button className="reaction">💚 31</button>
                  <button className="reaction">👏 12</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <TabBar active="team" />
    </div>
  )
}

// ──────────────────────────────────────────────
// Weekly Check-in
// ──────────────────────────────────────────────

const WORKED_WELL = ['The schedule', 'Session lengths', 'Coach audio', 'Team support', 'Rest days']
const CHANGE_OPTIONS = ['More runs', 'Fewer runs', 'Longer sessions', 'Shorter sessions', 'Different times', 'More guidance']

function CheckInScreen() {
  const navigate = useNavigate()
  const [feeling, setFeeling] = useState(null)
  const [body, setBody] = useState(null)
  const [worked, setWorked] = useState([])
  const [changes, setChanges] = useState([])

  const toggleWorked = (v) => setWorked(prev => prev.includes(v) ? prev.filter(x => x !== v) : [...prev, v])
  const toggleChange = (v) => setChanges(prev => prev.includes(v) ? prev.filter(x => x !== v) : [...prev, v])

  const canSubmit = feeling && body

  return (
    <div className="screen">
      <div className="nav-header">
        <button className="back-btn" onClick={() => navigate(-1)}><ChevronLeft /></button>
        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>Weekly Check-in</div>
        <div style={{ width: 36 }} />
      </div>

      <div className="checkin-note stagger-1">
        <span className="checkin-note-icon">💬</span>
        <div className="checkin-note-text">
          Your coach reads every check-in and adjusts your plan for next week.
        </div>
      </div>

      {/* Q1: How did the week feel? */}
      <div className="checkin-question stagger-2">
        <div className="checkin-question-title">How did this week feel?</div>
        <div className="checkin-options">
          {[
            { id: 'easy', icon: '😌', label: 'Too easy' },
            { id: 'right', icon: '💪', label: 'Just right' },
            { id: 'hard', icon: '😓', label: 'Too hard' },
          ].map(o => (
            <div key={o.id} className={`checkin-option ${feeling === o.id ? 'selected' : ''}`} onClick={() => setFeeling(o.id)}>
              <span className="checkin-option-icon">{o.icon}</span>
              <span className="checkin-option-label">{o.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Q2: Body feeling */}
      <div className="checkin-question stagger-3">
        <div className="checkin-question-title">How's your body feeling?</div>
        <div className="checkin-options">
          {[
            { id: 'great', icon: '✅', label: 'Great, no issues' },
            { id: 'sore', icon: '🤏', label: 'A little sore' },
            { id: 'hurts', icon: '⚠️', label: 'Something hurts' },
          ].map(o => (
            <div key={o.id} className={`checkin-option ${body === o.id ? 'selected' : ''}`} onClick={() => setBody(o.id)}>
              <span className="checkin-option-icon">{o.icon}</span>
              <span className="checkin-option-label">{o.label}</span>
            </div>
          ))}
        </div>
        {body === 'hurts' && (
          <textarea className="checkin-textarea" rows="2" placeholder="Where does it hurt? (optional)" />
        )}
      </div>

      {/* Q3: What worked well */}
      <div className="checkin-question stagger-4">
        <div className="checkin-question-title">What worked well?</div>
        <div className="checkin-pills">
          {WORKED_WELL.map(w => (
            <button key={w} className={`checkin-pill ${worked.includes(w) ? 'selected' : ''}`} onClick={() => toggleWorked(w)}>
              {w}
            </button>
          ))}
        </div>
      </div>

      {/* Q4: Anything to change */}
      <div className="checkin-question stagger-5">
        <div className="checkin-question-title">Anything you'd change?</div>
        <div className="checkin-pills">
          {CHANGE_OPTIONS.map(c => (
            <button key={c} className={`checkin-pill ${changes.includes(c) ? 'selected' : ''}`} onClick={() => toggleChange(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1" />

      <button
        className="btn btn-primary mt-24 stagger-6"
        disabled={!canSubmit}
        onClick={() => navigate('/plan')}
      >
        Send to Coach
      </button>
    </div>
  )
}

// ──────────────────────────────────────────────
// Live Team Run
// ──────────────────────────────────────────────

function LiveRunScreen() {
  const navigate = useNavigate()
  return (
    <div className="screen" style={{ paddingBottom: 36 }}>
      <div className="flex items-center justify-between mb-20">
        <div className="live-badge" style={{ padding: '5px 12px', fontSize: 12 }}>
          <span className="live-dot" />
          LIVE · 52 running
        </div>
        <button className="back-btn" onClick={() => navigate('/home')} style={{ marginLeft: 0 }}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <div className="coach-card stagger-1" style={{ padding: '10px 14px' }}>
        <div className="flex items-center gap-10">
          <span style={{ fontSize: 14 }}>🎤</span>
          <p className="text-callout" style={{ fontStyle: 'italic', flex: 1 }}>
            "Keep that pace steady, halfway there!"
          </p>
          <span className="text-caption">Coach Erin</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center stagger-2">
        <div className="run-timer">12:34</div>

        <div className="run-stats-row mt-24">
          <div className="run-stat">
            <div className="run-stat-value">1.1<span style={{ fontSize: 14, fontWeight: 400 }}>km</span></div>
            <div className="run-stat-label">Distance</div>
          </div>
          <div className="run-stat">
            <div className="run-stat-value">5:42<span style={{ fontSize: 14, fontWeight: 400 }}>/km</span></div>
            <div className="run-stat-label">Pace</div>
          </div>
        </div>

        <div className="w-full mt-32" style={{ maxWidth: 260 }}>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: '55%' }} />
          </div>
          <div className="flex justify-between mt-6">
            <span className="text-caption">1.1 km</span>
            <span className="text-caption">2.0 km</span>
          </div>
        </div>
      </div>

      <div className="card stagger-3 mb-16">
        <div className="live-feed">
          <div className="live-feed-item">
            <span style={{ fontSize: 13 }}>🎉</span>
            <span><strong style={{ fontWeight: 600 }}>Emma</strong> finished! 2.0km</span>
          </div>
          <div className="live-feed-item">
            <span style={{ fontSize: 13 }}>👏</span>
            <span><strong style={{ fontWeight: 600 }}>Lisa</strong> cheered you on</span>
          </div>
          <div className="live-feed-item">
            <span style={{ fontSize: 13 }}>🏃‍♀️</span>
            <span><strong style={{ fontWeight: 600 }}>Maria</strong> hit 1.5km</span>
          </div>
        </div>
      </div>

      <div className="run-actions stagger-4 mb-20">
        <button className="action-btn">
          <span style={{ fontSize: 16 }}>👏</span>
          <span className="action-btn-label">Cheer</span>
        </button>
        <button className="action-btn">
          <span style={{ fontSize: 16 }}>🎤</span>
          <span className="action-btn-label">Voice</span>
        </button>
        <button className="action-btn">
          <span style={{ fontSize: 16 }}>💬</span>
          <span className="action-btn-label">Message</span>
        </button>
      </div>

      <div className="flex justify-center stagger-5">
        <button className="pause-btn" onClick={() => navigate('/home')}>
          <div className="pause-icon"><span /><span /></div>
        </button>
      </div>
    </div>
  )
}

// ──────────────────────────────────────────────
// Tab Bar (3 tabs: Home, Plan, Team)
// ──────────────────────────────────────────────

function TabBar({ active }) {
  const navigate = useNavigate()
  const tabs = [
    {
      id: 'home', label: 'Home', path: '/home',
      icon: <svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 01-1.5 1.5h-4.125a.375.375 0 01-.375-.375V15a2.25 2.25 0 00-2.25-2.25h-1.5A2.25 2.25 0 009 15v6.125a.375.375 0 01-.375.375H4.5A1.5 1.5 0 013 20V10.5z" /></svg>
    },
    {
      id: 'plan', label: 'Plan', path: '/plan',
      icon: <svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 2v2M16 2v2M4 9h16" /><circle cx="9" cy="13" r="1" fill="currentColor" stroke="none" /><circle cx="15" cy="13" r="1" fill="currentColor" stroke="none" /><circle cx="9" cy="17" r="1" fill="currentColor" stroke="none" /></svg>
    },
    {
      id: 'team', label: 'Team', path: '/team',
      icon: <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></svg>
    },
  ]

  return (
    <div className="tab-bar">
      {tabs.map(t => (
        <button key={t.id} className={`tab-item ${active === t.id ? 'active' : ''}`} onClick={() => navigate(t.path)}>
          {t.icon}
          <span className="tab-label">{t.label}</span>
        </button>
      ))}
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
          <Route path="/onboarding/how" element={<HowItWorksScreen />} />
          <Route path="/onboarding/trainers" element={<TrainersScreen />} />
          <Route path="/onboarding/goal" element={<GoalScreen />} />
          <Route path="/onboarding/experience" element={<ExperienceScreen />} />
          <Route path="/onboarding/schedule" element={<ScheduleScreen />} />
          <Route path="/onboarding/challenges" element={<ChallengesScreen />} />
          <Route path="/onboarding/connect" element={<ConnectScreen />} />
          <Route path="/onboarding/loading" element={<LoadingScreen />} />
          <Route path="/onboarding/match" element={<MatchScreen />} />
          <Route path="/onboarding/paywall" element={<PaywallScreen />} />
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/plan" element={<PlanScreen />} />
          <Route path="/team" element={<TeamScreen />} />
          <Route path="/checkin" element={<CheckInScreen />} />
          <Route path="/live" element={<LiveRunScreen />} />
        </Routes>
      </Phone>
    </BrowserRouter>
  )
}

export default App
