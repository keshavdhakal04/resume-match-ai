import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import '../styles/Navbar.css'

export default function Navbar() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    setMenuOpen(false)
    navigate('/')
  }

  const isActive = (path) => location.pathname === path
  const userInitial = user?.email?.charAt(0).toUpperCase()

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-icon">⚡</span>
          <span className="logo-text">
            ResumeMatch <span className="logo-ai">AI</span>
          </span>
        </Link>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {user ? (
            <>
              <Link
                to="/new"
                className={`nav-link ${isActive('/new') ? 'nav-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                ⚡ New Project
              </Link>
              <Link
                to="/dashboard"
                className={`nav-link ${isActive('/dashboard') ? 'nav-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                to="/profile"
                className={`nav-link ${isActive('/profile') ? 'nav-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Profile
              </Link>
              <div className="navbar-user">
                <div className="user-avatar">{userInitial}</div>
                <span className="user-email text-muted">{user.email}</span>
              </div>
              <button className="btn btn-outline btn-sm" onClick={handleSignOut}>
                Log out
              </button>
            </>
          ) : (
            <>
              <a
                href="#features"
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                How it works
              </a>
              <Link
                to="/login"
                className="btn btn-outline btn-sm"
                onClick={() => setMenuOpen(false)}
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="btn btn-primary btn-sm"
                onClick={() => setMenuOpen(false)}
              >
                Get started
              </Link>
            </>
          )}
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger ${menuOpen ? 'open' : ''}`}></span>
        </button>
      </div>
    </nav>
  )
}