import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getProfile } from '../services/profile'
import { generateResumeMatch } from '../services/ai'
import '../styles/newproject.css'

export default function NewProject() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [jobDescription, setJobDescription] = useState('')
  const [resume, setResume] = useState('')
  const [template, setTemplate] = useState('harvard')
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState('')
  const [profileMissing, setProfileMissing] = useState(false)

  useEffect(() => {
    async function loadProfile() {
      const { data } = await getProfile(user.id)
      if (!data || !data.original_resume) {
        setProfileMissing(true)
      } else {
        setResume(data.original_resume)
        setTemplate(data.template_preference || 'harvard')
      }
      setLoading(false)
    }
    loadProfile()
  }, [user.id])

  const handleGenerate = async () => {
    if (!jobDescription.trim()) {
      setError('Please paste a job description.')
      return
    }
    if (!resume.trim()) {
      setError('Please add your resume in your profile first.')
      return
    }

    setError('')
    setGenerating(true)

    const { data, error } = await generateResumeMatch({
      resume,
      jobDescription,
      template
    })

    setGenerating(false)

    if (error) {
      setError(error)
      return
    }

    navigate('/results', {
      state: {
        result: data,
        jobDescription,
        resume,
        template
      }
    })
  }

  if (loading) {
    return (
      <div className="loading-center">
        <span className="spinner" style={{ width: 32, height: 32, borderWidth: 3 }}></span>
      </div>
    )
  }

  if (profileMissing) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="card missing-profile">
            <span style={{ fontSize: '2.5rem' }}>📄</span>
            <h2>No resume found</h2>
            <p className="text-muted">You need to save your resume in your profile before generating.</p>
            <button className="btn btn-primary" onClick={() => navigate('/profile')}>
              Go to Profile →
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="newproject-header">
          <h1 className="page-title">New Project</h1>
          <p className="text-muted">Paste a job description and we'll tailor your resume instantly.</p>
        </div>

        <div className="newproject-grid">
          {/* Left — Job Description */}
          <div className="card newproject-section">
            <div className="section-label">
              <span className="section-icon">💼</span>
              <div>
                <h2 className="section-title">Job Description</h2>
                <p className="text-muted section-desc">Paste the full job posting below.</p>
              </div>
            </div>

            <textarea
              className="resume-textarea"
              placeholder="Paste the job description here...

Example:
We are looking for a Senior Software Engineer to join our team...

Requirements:
- 5+ years of experience with React and Node.js
- Experience with cloud platforms (AWS, GCP)
- Strong understanding of system design..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={16}
            />

            <div className="resume-meta text-muted">
              {jobDescription.length > 0
                ? `${jobDescription.length} characters`
                : 'No job description yet'}
            </div>
          </div>

          {/* Right — Resume Preview + Actions */}
          <div className="newproject-sidebar">
            <div className="card newproject-section">
              <div className="section-label">
                <span className="section-icon">📄</span>
                <div>
                  <h2 className="section-title">Your Resume</h2>
                  <p className="text-muted section-desc">Edit for this session only.</p>
                </div>
              </div>

              <textarea
                className="resume-textarea"
                value={resume}
                onChange={(e) => setResume(e.target.value)}
                rows={10}
                placeholder="Your resume will load here..."
              />
            </div>

            <div className="card newproject-section">
              <div className="section-label">
                <span className="section-icon">🎨</span>
                <div>
                  <h2 className="section-title">Style</h2>
                  <p className="text-muted section-desc">
                    Using: <strong style={{ color: 'var(--color-primary)' }}>
                      {template.charAt(0).toUpperCase() + template.slice(1)}
                    </strong>
                  </p>
                </div>
              </div>
              <p className="text-muted" style={{ fontSize: '0.85rem' }}>
                Change your default style in{' '}
                <span
                  style={{ color: 'var(--color-primary)', cursor: 'pointer' }}
                  onClick={() => navigate('/profile')}
                >
                  Profile →
                </span>
              </p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <button
              className="btn btn-primary btn-full generate-btn"
              onClick={handleGenerate}
              disabled={generating}
            >
              {generating ? (
                <>
                  <span className="spinner"></span>
                  Generating... this may take 20–30 seconds
                </>
              ) : (
                '⚡ Generate Tailored Resume'
              )}
            </button>

            {generating && (
              <div className="generating-hint text-muted">
                🤖 AI is analyzing the job description and rewriting your resume...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}