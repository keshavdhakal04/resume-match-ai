import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { supabase } from '../services/supabase'
import '../styles/Dashboard.css'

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

function ProjectCard({ project, onDelete }) {
  const [expanded, setExpanded] = useState(false)
  const [activeTab, setActiveTab] = useState('resume')
  const [deleting, setDeleting] = useState(false)

  const score = project.score || {}
  const totalScore = score.total ?? 0
  const scoreColor = totalScore >= 75 ? '#00d4aa' : totalScore >= 50 ? '#6c63ff' : '#ff5c7c'

  const date = new Date(project.created_at).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  })

  const preview = project.job_description?.slice(0, 160) + '...'

  const handleDelete = async () => {
    if (!confirm('Delete this project? This cannot be undone.')) return
    setDeleting(true)
    await onDelete(project.id)
  }

  return (
    <div className={`card project-card ${expanded ? 'expanded' : ''}`}>
      {/* Card Header */}
      <div className="project-card-header">
        <div className="project-meta">
          <span className="project-date text-muted">{date}</span>
          <div
            className="project-score-badge"
            style={{ color: scoreColor, borderColor: scoreColor }}
          >
            {totalScore}
            <span className="score-badge-label">/100</span>
          </div>
        </div>

        <p className="project-preview text-muted">{preview}</p>

        <div className="project-card-footer">
          <div className="score-mini-bars">
            <span className="mini-bar-item">
              <span className="text-muted" style={{ fontSize: '0.78rem' }}>Skills</span>
              <span style={{ color: score.skills >= 75 ? '#00d4aa' : score.skills >= 50 ? '#6c63ff' : '#ff5c7c', fontWeight: 700, fontSize: '0.85rem' }}>
                {score.skills ?? 0}
              </span>
            </span>
            <span className="mini-bar-item">
              <span className="text-muted" style={{ fontSize: '0.78rem' }}>Keywords</span>
              <span style={{ color: score.keywords >= 75 ? '#00d4aa' : score.keywords >= 50 ? '#6c63ff' : '#ff5c7c', fontWeight: 700, fontSize: '0.85rem' }}>
                {score.keywords ?? 0}
              </span>
            </span>
            <span className="mini-bar-item">
              <span className="text-muted" style={{ fontSize: '0.78rem' }}>Experience</span>
              <span style={{ color: score.experience >= 75 ? '#00d4aa' : score.experience >= 50 ? '#6c63ff' : '#ff5c7c', fontWeight: 700, fontSize: '0.85rem' }}>
                {score.experience ?? 0}
              </span>
            </span>
          </div>

          <div className="project-actions">
            <button
              className="btn btn-outline btn-sm"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? '▲ Collapse' : '▼ View'}
            </button>
            <button
              className="btn btn-danger btn-sm"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? <span className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }}></span> : '🗑'}
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      {expanded && (
        <div className="project-expanded">
          <div className="expand-divider"></div>

          <div className="expand-grid">
            <div className="expand-main">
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
                <button
                  className={`tab-btn ${activeTab === 'job' ? 'active' : ''}`}
                  onClick={() => setActiveTab('job')}
                >
                  💼 Job Description
                </button>
              </div>

              <div className="expand-content card">
                <pre className="result-text">
                  {activeTab === 'resume'
                    ? project.tailored_resume
                    : activeTab === 'cover'
                    ? project.cover_letter
                    : project.job_description}
                </pre>
              </div>

              <div className="expand-copy-row">
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => navigator.clipboard.writeText(
                    activeTab === 'resume' ? project.tailored_resume : project.cover_letter
                  )}
                >
                  📋 Copy
                </button>
              </div>
            </div>

            <div className="expand-score">
              <div className="card score-card">
                <h3 className="section-title">Match Score</h3>
                <div className="total-score" style={{ borderColor: scoreColor }}>
                  <span className="total-score-number" style={{ color: scoreColor }}>
                    {totalScore}
                  </span>
                  <span className="total-score-label text-muted">out of 100</span>
                </div>
                <div className="score-bars">
                  <ScoreBar label="Skills" value={score.skills ?? 0} />
                  <ScoreBar label="Keywords" value={score.keywords ?? 0} />
                  <ScoreBar label="Experience" value={score.experience ?? 0} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadProjects() {
      const { data } = await supabase
        .from('projects')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      setProjects(data || [])
      setLoading(false)
    }
    loadProjects()
  }, [user.id])

  const handleDelete = async (id) => {
    await supabase.from('projects').delete().eq('id', id)
    setProjects((prev) => prev.filter((p) => p.id !== id))
  }

  if (loading) {
    return (
      <div className="loading-center">
        <span className="spinner" style={{ width: 32, height: 32, borderWidth: 3 }}></span>
      </div>
    )
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1 className="page-title">Dashboard</h1>
            <p className="text-muted">
              {projects.length > 0
                ? `${projects.length} saved project${projects.length > 1 ? 's' : ''}`
                : 'No projects yet'}
            </p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/new')}
          >
            ⚡ New Project
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="empty-state card">
            <span className="empty-icon">📂</span>
            <h2 className="empty-title">No projects yet</h2>
            <p className="text-muted empty-desc">
              Generate your first tailored resume and save it here.
            </p>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/new')}
            >
              ⚡ Create First Project
            </button>
          </div>
        ) : (
          <div className="projects-list">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}