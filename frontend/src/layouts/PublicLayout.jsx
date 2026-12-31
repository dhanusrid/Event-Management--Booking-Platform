import React, { useState } from 'react'
import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom'
import { Sparkles, Menu, X, LayoutDashboard, LogOut } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { currentUser, logout } = useApp()
  const navigate = useNavigate()

  const dashboardPath =
    currentUser?.role === 'admin'
      ? '/admin'
      : currentUser?.role === 'organizer'
      ? '/organizer'
      : '/customer'

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand">
            <span className="brand-icon"><Sparkles size={20} /></span>
            <span>EventSphere</span>
          </Link>

          <nav className="nav-links">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/events" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Explore Events
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Contact
            </NavLink>
          </nav>

          <div className="nav-actions">
            {currentUser ? (
              <>
                <Link to={dashboardPath} className="btn btn-primary btn-sm">
                  <LayoutDashboard size={16} /> Dashboard
                </Link>
                <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
                <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
              </>
            )}
          </div>

          <button
            className="btn btn-ghost btn-icon mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          style={{
            background: '#fff',
            borderBottom: '1px solid var(--border)',
            padding: '16px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12
          }}
        >
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/events" onClick={() => setMenuOpen(false)}>Explore Events</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          <hr style={{ border: 'none', borderTop: '1px solid var(--border)' }} />
          {currentUser ? (
            <>
              <Link to={dashboardPath} className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>
                Dashboard
              </Link>
              <button className="btn btn-secondary btn-sm" onClick={() => { setMenuOpen(false); handleLogout(); }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link to="/" className="brand" style={{ color: '#fff', marginBottom: 14, display: 'inline-flex' }}>
                <span className="brand-icon"><Sparkles size={20} /></span>
                <span>EventSphere</span>
              </Link>
              <p style={{ fontSize: '0.9rem', color: '#94a3b8', maxWidth: 300 }}>
                Discover, host, and manage unforgettable live concerts, conferences, workshops, and community experiences.
              </p>
            </div>
            <div>
              <h4>Platform</h4>
              <ul className="footer-links">
                <li><Link to="/events">Explore Events</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/contact">Contact Support</Link></li>
              </ul>
            </div>
            <div>
              <h4>Dashboards</h4>
              <ul className="footer-links">
                <li><Link to="/login">Customer Portal</Link></li>
                <li><Link to="/login">Organizer Studio</Link></li>
                <li><Link to="/login">Admin Console</Link></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul className="footer-links">
                <li>support@eventsphere.com</li>
                <li>+1 (555) 123-4567</li>
                <li>San Francisco, CA</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} EventSphere Inc. All rights reserved.</span>
            <span>Built with React, Vite & Lucide Icons</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
