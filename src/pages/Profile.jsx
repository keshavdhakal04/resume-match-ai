import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { getProfile, saveProfile } from '../services/profile'
import { useToast } from '../components/Toast'
import '../styles/Profile.css'

const templates = [
  {
    id: 'harvard',
    label: 'Harvard',
    icon: '🎓',
    desc: 'Formal, structured, traditional — ideal for finance, law, academia.'
  },
  {
    id: 'modern',
    label: 'Modern',
    icon: '⚡',
    desc: 'Bold headers, clean layout — great for tech and startups.'
  },
  {
    id: 'minimal',
    label: 'Minimal',
    icon: '✦',
    desc: 'Concise, whitespace-focused — perfect for design and creative roles.'
  }
]

export default function Profile() {
  const { user } = useAuth()
  const [resume, setResume] = useState('')
  const [template, setTemplate] = useState('harvard')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const { addToast } = useToast()

  useEffect(() => {
    async function loadProfile() {
      const { data } = await getProfile(user.id)
      if (data) {
        setResume(data.original_resume || '')
        setTemplate(data.template_preference || 'harvard')
      }
      setLoading(false)
    }
    loadProfile()
  }, [user.id])

  const handleSave = async () => {
    if (!resume.trim()) {
      setError('Please paste your resume before saving.')
      return
    }

    setError('')
    setSaving(true)
    setSuccess(false)

    const { error } = await saveProfile(user.id, {
      original_resume: resume,
      template_preference: template
    })

    if (error) {
  setError(error.message)
  addToast(error.message, 'error')
} else {
  addToast('Profile saved successfully!', 'success')
}

    setSaving(false)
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
        <div className="profile-header">
          <h1 className="page-title">Your Profile</h1>
          <p className="text-muted">Save your base resume and preferred style. We use these for every generation.</p>
        </div>

        <div className="profile-grid">
          {/* Resume Section */}
          <div className="card profile-section">
            <div className="section-label">
              <span className="section-icon">📄</span>
              <div>
                <h2 className="section-title">Your Resume</h2>
                <p className="text-muted section-desc">Paste your full resume here. Plain text works best.</p>
              </div>
            </div>

            <textarea
              className="resume-textarea"
              placeholder="Paste your full resume here...

Example:
John Doe
john@email.com | LinkedIn | GitHub

EXPERIENCE
Software Engineer at Acme Corp (2022–Present)
- Built scalable APIs serving 1M+ requests/day
- Led migration to microservices architecture

EDUCATION
B.S. Computer Science, MIT 2022

SKILLS
JavaScript, React, Node.js, PostgreSQL, AWS"
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              rows={20}
            />

            <div className="resume-meta text-muted">
              {resume.length > 0 ? `${resume.length} characters · ${resume.trim().split(/\s+/).length} words` : 'No resume saved yet'}
            </div>
          </div>

          {/* Template + Save Section */}
          <div className="profile-sidebar">
            <div className="card profile-section">
              <div className="section-label">
                <span className="section-icon">🎨</span>
                <div>
                  <h2 className="section-title">Template Style</h2>
                  <p className="text-muted section-desc">Used for your resume and cover letter.</p>
                </div>
              </div>

              <div className="template-options">
                {templates.map((t) => (
                  <button
                    key={t.id}
                    className={`template-option ${template === t.id ? 'active' : ''}`}
                    onClick={() => setTemplate(t.id)}
                  >
                    <span className="template-icon">{t.icon}</span>
                    <div className="template-info">
                      <span className="template-label">{t.label}</span>
                      <span className="template-desc text-muted">{t.desc}</span>
                    </div>
                    {template === t.id && <span className="template-check">✓</span>}
                  </button>
                ))}
              </div>
            </div>

            <div className="card profile-section save-section">
              <div className="section-label">
                <span className="section-icon">💾</span>
                <div>
                  <h2 className="section-title">Save Profile</h2>
                  <p className="text-muted section-desc">Your resume and style preference.</p>
                </div>
              </div>

              {error && <div className="auth-error">{error}</div>}

              {success && (
                <div className="save-success">
                  ✅ Profile saved successfully!
                </div>
              )}

              <button
                className="btn btn-primary btn-full"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? <><span className="spinner"></span> Saving...</> : '💾 Save Profile'}
              </button>

              <p className="text-muted save-note">
                You can update your resume anytime before generating.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}