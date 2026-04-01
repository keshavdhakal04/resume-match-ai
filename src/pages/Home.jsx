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

export default function Home() {
  return (
    <main className="home">
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="badge badge-accent hero-badge">AI-Powered Resume Builder</div>
          <h1 className="hero-title">
            Land more interviews with a
            <span className="gradient-text"> perfectly tailored</span> resume
          </h1>
          <p className="hero-subtitle">
            Paste a job description. Get a custom resume, cover letter, and match score — in seconds.
            Built for real jobs. Optimized for ATS.
          </p>
          <div className="hero-cta">
            <a href="/signup" className="btn btn-primary btn-lg">Start for free →</a>
            <a href="#how-it-works" className="btn btn-outline btn-lg">See how it works</a>
          </div>
          <p className="hero-note text-muted">No credit card required · 5 free generations/month</p>
        </div>

        <div className="hero-glow"></div>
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
            <p className="section-subtitle text-muted">Four steps from resume to interview.</p>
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
          <p className="cta-sub text-muted">Join thousands of job seekers getting more interviews.</p>
          <a href="/signup" className="btn btn-primary btn-lg">Get started free →</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <span className="logo-text">⚡ ResumeMatch <span className="logo-ai">AI</span></span>
          <p className="text-muted footer-copy">© 2025 ResumeMatch AI. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}