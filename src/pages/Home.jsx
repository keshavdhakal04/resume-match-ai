import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import '../styles/Home.css'

const features = [
  {
    icon: '🎯',
    title: 'Tailored Resume',
    desc: 'AI rewrites your resume to match each job description — ATS-optimized every time.',
  },
  {
    icon: '✉️',
    title: 'Cover Letter Generator',
    desc: 'Get a personalized cover letter in seconds, matched to your style and the job.',
  },
  {
    icon: '📊',
    title: 'Match Score',
    desc: 'See exactly how well your resume fits the role with a detailed breakdown.',
  },
  {
    icon: '🎨',
    title: 'Style Templates',
    desc: 'Choose from Harvard, Modern, or Minimal — your documents, your brand.',
  },
  {
    icon: '💾',
    title: 'Project Dashboard',
    desc: 'All your applications saved in one place, ready to revisit and improve.',
  },
  {
    icon: '⚡',
    title: 'Instant Results',
    desc: 'Get your tailored resume and cover letter in under 30 seconds.',
  },
]

const steps = [
  { step: '01', title: 'Paste your resume', desc: 'Add your base resume once. We save it for every application.' },
  { step: '02', title: 'Add a job description', desc: 'Paste any job posting and choose your preferred style.' },
  { step: '03', title: 'Generate & score', desc: 'AI tailors your resume, writes a cover letter, and gives you a match score.' },
  { step: '04', title: 'Refine & save', desc: 'Edit, improve, shorten — then save everything to your dashboard.' },
]

const stats = [
  { value: '10x', label: 'Faster applications' },
  { value: '3×', label: 'More interviews' },
  { value: '100%', label: 'ATS optimized' },
  { value: 'Free', label: 'To get started' },
]

export default function Home() {
  const { user } = useAuth()
  const navigate = useNavigate()

  return (
    <main className="home">
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="badge badge-accent hero-badge">
            🤖 Powered by Llama 3.3 · Free to start
          </div>
          <h1 className="hero-title">
            Land more interviews with a
            <span className="gradient-text"> perfectly tailored</span> resume
          </h1>
          <p className="hero-subtitle">
            Paste a job description. Get a custom resume, cover letter, and match score — in seconds.
            Built for real jobs. Optimized for ATS.
          </p>
          <div className="hero-cta">
            {user ? (
              <>
                <button
                  className="btn btn-primary btn-lg"
                  onClick={() => navigate('/new')}
                >
                  ⚡ New Project →
                </button>
                <button
                  className="btn btn-outline btn-lg"
                  onClick={() => navigate('/dashboard')}
                >
                  View Dashboard
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-primary btn-lg"
                  onClick={() => navigate('/signup')}
                >
                  Start for free →
                </button>
                <button
                  className="btn btn-outline btn-lg"
                  onClick={() => navigate('/login')}
                >
                  Log in
                </button>
              </>
            )}
          </div>
          <p className="hero-note text-muted">
            No credit card required · Free API · 100% private
          </p>
        </div>
        <div className="hero-glow"></div>
      </section>

      {/* Stats */}
      <section className="stats-bar">
        <div className="container stats-inner">
          {stats.map((s) => (
            <div className="stat-item" key={s.label}>
              <span className="stat-value gradient-text">{s.value}</span>
              <span className="stat-label text-muted">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Everything you need to get hired</h2>
            <p className="section-subtitle text-muted">
              One tool to tailor, score, and save every application.
            </p>
          </div>
          <div className="features-grid">
            {features.map((f) => (
              <div className="card feature-card" key={f.title}>
                <span className="feature-icon">{f.icon}</span>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How it works</h2>
            <p className="section-subtitle text-muted">
              Four steps from resume to interview.
            </p>
          </div>
          <div className="steps-grid">
            {steps.map((s) => (
              <div className="step-card" key={s.step}>
                <span className="step-number">{s.step}</span>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc text-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <h2 className="cta-title">Ready to match your dream job?</h2>
          <p className="cta-sub text-muted">
            Join thousands of job seekers getting more interviews.
          </p>
          {user ? (
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/new')}>
              ⚡ Create new project →
            </button>
          ) : (
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/signup')}>
              Get started free →
            </button>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <span className="navbar-logo">
            ⚡ ResumeMatch <span className="logo-ai">AI</span>
          </span>
          <p className="text-muted footer-copy">
            © 2025 ResumeMatch AI. Built with ❤️ using React + Supabase + NVIDIA AI.
          </p>
        </div>
      </footer>
    </main>
  )
}