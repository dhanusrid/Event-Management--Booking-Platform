import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { LogIn, Sparkles } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../context/ToastContext'

export default function LoginPage() {
  const { login } = useApp()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const redirectByRole = (role) => {
    const from = location.state?.from
    if (from) return navigate(from, { replace: true })
    if (role === 'admin') navigate('/admin', { replace: true })
    else if (role === 'organizer') navigate('/organizer', { replace: true })
    else navigate('/customer', { replace: true })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const res = login(email, password)
    if (!res.ok) {
      setError(res.error)
      return
    }
    showToast(`Welcome back, ${res.user.name}!`, 'success')
    redirectByRole(res.user.role)
  }

  const fillDemo = (demoEmail) => {
    setEmail(demoEmail)
    setPassword('password123')
    setError('')
  }

  return (
    <div style={{ padding: '48px 24px', display: 'flex', justifyContent: 'center' }}>
      <div className="card" style={{ width: '100%', maxWidth: 440 }}>
        <div className="card-body" style={{ padding: 28 }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div className="brand-icon" style={{ margin: '0 auto 12px' }}>
              <Sparkles size={20} />
            </div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Sign in to EventSphere</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>
              Access your dashboard and manage your events
            </p>
          </div>

          {error && (
            <div style={{ background: 'var(--danger-bg)', color: 'var(--danger-text)', padding: '10px 12px', borderRadius: 8, fontSize: '0.85rem', marginBottom: 16 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: 6 }}>
              <LogIn size={16} /> Sign In
            </button>
          </form>

          <div style={{ marginTop: 20, paddingTop: 18, borderTop: '1px solid var(--border)' }}>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase' }}>
              Quick Demo Accounts (password123)
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => fillDemo('customer@eventsphere.com')}>
                Customer
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => fillDemo('organizer@eventsphere.com')}>
                Organizer
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => fillDemo('admin@eventsphere.com')}>
                Admin
              </button>
            </div>
          </div>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Don&apos;t have an account?{' '}
            <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
