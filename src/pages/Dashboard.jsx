import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getProjects, deleteProject } from '../services/projects'
import { useToast } from '../components/Toast'
import '../styles/Dashboard.css'

function ScoreCircle({ score }) {
  const total = score?.total ?? 0
  const color = total >= 75 ? '#00d4aa' : total >= 50 ? '#6c63ff' : '#ff5c7c'
  return (
    <div className="score-circle" style={{ borderColor: color }}>
      <span className="score-circle-number" style={{ color }}>{total}</span>
      <span className="score-circle-label">score</span>
    </div>
  )
}

function ProjectCard({ project, onDelete }) {
  const [expanded, setExpanded] = useState(false)
  const [activeTab, setActiveTab] = useState('resume')
  const [deleting, setDeleting] = useState(false)
  const [copied, setCopied] = useState('')

  const date = new Date(project.created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })

  const preview = project.job_description?.slice(0, 160) + '...'

  const handleDelete = async () => {
    if (!confirm('Delete this project? This cannot be undone.')) return
    setDeleting(true)
    await onDelete(project.id)
  }

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(''), 2000)
  }

  return (
    <div className={`card project-card ${expanded ? 'expanded' : ''}`}>
      {/* Card Header */}
      <div className="project-card-header">
        <ScoreCircle score={project.score} />

        <div className="project-card-info">
          <p className="project-preview text-muted">{preview}</p>
          <span className="project-date text-muted">📅 {date}</span>
        </div>

        <div className="project-card-actions">
          <button
            className="btn btn-outline btn-sm"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? '▲ Collapse' : '▼ Expand'}
          </button>
          <button
            className="btn btn-delete btn-sm"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? <span className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }}></span> : '🗑️'}
          </button>
        </div>
      </div>

      {/* Score breakdown mini bars */}
      <div className="project-score-bars">
        {['skills', 'keywords', 'experience'].map((key) => {
          const val = project.score?.[key] ?? 0
          const color = val >= 75 ? '#00d4aa' : val >= 50 ? '#6c63ff' : '#ff5c7c'
          return (
            <div className="mini-bar-item" key={key}>
              <span className="mini-bar-label text-muted">{key}</span>
              <div className="mini-bar-track">
                <div className="mini-bar-fill" style={{ width: `${val}%`, background: color }}></div>
              </div>
              <span className="mini-bar-value" style={{ color }}>{val}</span>
            </div>
          )
        })}
      </div>

      {/* Expanded Content */}
      {expanded && (
        <div className="project-expanded">
          <div className="expanded-tabs">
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

          <div className="expanded-content">
            <pre className="result-text">
              {activeTab === 'resume'
                ? project.tailored_resume
                : activeTab === 'cover'
                ? project.cover_letter
                : project.job_description}
            </pre>
          </div>

          <div className="expanded-copy-bar">
            <button
              className="btn btn-outline btn-sm"
             onClick={() => {navigator.clipboard.writeText(project.tailored_resume)
                            addToast('Resume copied!', 'success')
                            }}
            >
              {copied === 'resume' ? '✅ Copied!' : '📋 Copy Resume'}
            </button>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => handleCopy(project.cover_letter, 'cover')}
            >
              {copied === 'cover' ? '✅ Copied!' : '📋 Copy Cover Letter'}
            </button>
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
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProjects() {
      const { data, error } = await getProjects(user.id)
      if (error) {
        setError(error.message)
      } else {
        setProjects(data || [])
      }
      setLoading(false)
    }
    loadProjects()
  }, [user.id])

  const handleDelete = async (projectId) => {
    const { error } = await deleteProject(projectId)
    if (!error) {
      setProjects((prev) => prev.filter((p) => p.id !== projectId))
    }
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

        {error && <div className="auth-error" style={{ marginBottom: '1.5rem' }}>{error}</div>}

        {projects.length === 0 ? (
          <div className="empty-state card">
            <span className="empty-icon">📂</span>
            <h2 className="empty-title">No saved projects yet</h2>
            <p className="text-muted empty-desc">
              Generate your first tailored resume and save it to see it here.
            </p>
            <button className="btn btn-primary" onClick={() => navigate('/new')}>
              ⚡ Create your first project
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