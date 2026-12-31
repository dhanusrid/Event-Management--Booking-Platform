import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { useToast } from '../../context/ToastContext'

export default function ContactPage() {
  const { showToast } = useToast()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      showToast('Please fill in all required fields.', 'error')
      return
    }
    showToast('Your message has been sent! We will reply shortly.', 'success')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="container" style={{ padding: '48px 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 className="page-title">Contact Us</h1>
        <p className="page-subtitle">Have questions about booking or hosting an event? Reach out to our team.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>
        <div className="card card-body">
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                className="form-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input
                type="email"
                className="form-input"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <input
                className="form-input"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="How can we help?"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Message *</label>
              <textarea
                className="form-textarea"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message..."
              />
            </div>
            <button type="submit" className="btn btn-primary">
              <Send size={16} /> Send Message
            </button>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card card-body" style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <Mail size={22} color="#4f46e5" />
            <div>
              <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>Email Support</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>support@eventsphere.com</p>
            </div>
          </div>
          <div className="card card-body" style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <Phone size={22} color="#4f46e5" />
            <div>
              <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>Phone</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="card card-body" style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <MapPin size={22} color="#4f46e5" />
            <div>
              <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>Office</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>548 Market St, San Francisco, CA</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
