import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { generateResumeMatch } from '../services/ai'
import { supabase } from '../services/supabase'
import { useToast } from '../components/Toast'
import '../styles/Results.css'

function ScoreBar({ label, value }) {
  const color = value >= 75 ? '#00d4aa' : value >= 50 ? '#6c63ff' : '#ff5c7c'
  return (
    <div className="score-bar-item">
      <div className="score-bar-header">
        <span className="score-bar-label">{label}</span>
        <span className="score-bar-value" style={{ color }}>{value}</span>
      </div>
      <div className="score-bar-track">
        <div
          className="score-bar-fill"
          style={{ width: `${value}%`, background: color }}
        ></div>
      </div>
    </div>
  )
}

export default function Results() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const { result, jobDescription, resume, template } = location.state || {}

  const [current, setCurrent] = useState(result)
  const [improving, setImproving] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('resume')
  const { addToast } = useToast()

  if (!result) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="card" style={{
            maxWidth: 480,
            margin: '4rem auto',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <span style={{ fontSize: '2.5rem' }}>⚠️</span>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>No results found</h2>
            <p className="text-muted">Please generate from the New Project page.</p>
            <button className="btn btn-primary" onClick={() => navigate('/new')}>
              Go to New Project →
            </button>
          </div>
        </div>
      </div>
    )
  }

  const handleImprove = async (instruction) => {
    setImproving(true)
    setError('')

    const { data, error } = await generateResumeMatch({
      resume,
      jobDescription,
      template,
      instruction
    })

    setImproving(false)

    if (error) {
      setError(error)
      return
    }

    setCurrent(data)
  }

  const handleSave = async () => {
    setSaving(true)
    setError('')

    const { error } = await supabase.from('projects').insert({
      user_id: user.id,
      job_description: jobDescription,
      tailored_resume: current.tailored_resume,
      cover_letter: current.cover_letter,
      score: current.score
    })

    setSaving(false)

    if (error) {
      setError(error.message)
      addToast(error.message, 'error')
    } else {
      setSaved(true)
      addToast('Project saved to dashboard!', 'success')
    }
  }

  const totalScore = current.score?.total ?? 0
  const scoreColor = totalScore >= 75 ? '#00d4aa' : totalScore >= 50 ? '#6c63ff' : '#ff5c7c'

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="results-header">
          <div>
            <h1 className="page-title">Your Results</h1>
            <p className="text-muted">AI-tailored resume and cover letter ready.</p>
          </div>
          <div className="results-actions">
            {saved ? (
              <span className="save-success">✅ Saved to dashboard</span>
            ) : (
              <button
                className="btn btn-primary"
                onClick={handleSave}
                disabled={saving}
              >
                {saving
                  ? <><span className="spinner"></span> Saving...</>
                  : '💾 Save to Dashboard'}
              </button>
            )}
            <button className="btn btn-outline" onClick={() => navigate('/new')}>
              ← New Project
            </button>
          </div>
        </div>

        {error && (
          <div className="auth-error" style={{ marginBottom: '1rem' }}>
            {error}
          </div>
        )}

        <div className="results-grid">

          {/* ── LEFT: Resume + Cover Letter ── */}
          <div className="results-main">
            <div className="results-tabs">
              <button
                className={`tab-btn ${activeTab === 'resume' ? 'active' : ''}`}
                onClick={() => setActiveTab('resume')}
              >
                📄 Tailored Resume
              </button>
              <button
                className={`tab-btn ${activeTab === 'cover' ? 'active' : ''}`}
                onClick={() => setActiveTab('cover')}
              >
                ✉️ Cover Letter
              </button>
            </div>

            <div className="card results-content">
              {improving ? (
                <div className="improving-state">
                  <span className="spinner" style={{ width: 32, height: 32, borderWidth: 3 }}></span>
                  <p className="text-muted">AI is improving your document...</p>
                </div>
              ) : (
                <pre className="result-text">
                  {activeTab === 'resume'
                    ? current.tailored_resume
                    : current.cover_letter}
                </pre>
              )}
            </div>

            <div className="improve-bar">
              <span className="text-muted" style={{ fontSize: '0.85rem' }}>Improve:</span>
              {[
                { label: '✨ More professional', instruction: 'Make it more professional and polished' },
                { label: '✂️ Shorten', instruction: 'Make it more concise and shorter' },
                { label: '🎯 Better keywords', instruction: 'Add more relevant keywords from the job description' },
              ].map((action) => (
                <button
                  key={action.label}
                  className="btn btn-outline improve-btn"
                  onClick={() => handleImprove(action.instruction)}
                  disabled={improving}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Score + Export ── */}
          <div className="results-sidebar">

            {/* Score Card */}
            <div className="card score-card">
              <h2 className="section-title">Match Score</h2>

              <div className="total-score" style={{ borderColor: scoreColor }}>
                <span className="total-score-number" style={{ color: scoreColor }}>
                  {totalScore}
                </span>
                <span className="total-score-label text-muted">out of 100</span>
              </div>

              <div className="score-bars">
                <ScoreBar label="Skills Match" value={current.score?.skills ?? 0} />
                <ScoreBar label="Keywords Match" value={current.score?.keywords ?? 0} />
                <ScoreBar label="Experience Match" value={current.score?.experience ?? 0} />
              </div>

              <div className="score-tip text-muted">
                {totalScore >= 75
                  ? '🎉 Great match! You are a strong candidate.'
                  : totalScore >= 50
                  ? '👍 Good match. Use Improve buttons to boost your score.'
                  : '💡 Low match. Try adding more relevant keywords.'}
              </div>
            </div>

            {/* Export Card */}
<div className="card copy-card">
  <h2 className="section-title">Copy</h2>

  <button
    className="btn btn-outline btn-full"
    onClick={() => {
      navigator.clipboard.writeText(current.tailored_resume)
      addToast('Resume copied!', 'success')
    }}
  >
    📋 Copy Resume
  </button>

  <button
    className="btn btn-outline btn-full"
    onClick={() => {
      navigator.clipboard.writeText(current.cover_letter)
      addToast('Cover letter copied!', 'success')
    }}
  >
    📋 Copy Cover Letter
  </button>
</div>

          </div>
        </div>
      </div>
    </div>
  )
}