import React from 'react'
import { ShieldCheck, Users, Globe, Award } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="container" style={{ padding: '48px 24px' }}>
      <div style={{ maxWidth: 740, marginBottom: 40 }}>
        <span className="badge badge-primary" style={{ marginBottom: 12 }}>About EventSphere</span>
        <h1 className="page-title" style={{ fontSize: '2.2rem' }}>
          Connecting people through memorable live experiences.
        </h1>
        <p className="page-subtitle" style={{ fontSize: '1.05rem', marginTop: 12, lineHeight: 1.7 }}>
          EventSphere is a modern event management and ticket booking platform designed to make discovering, hosting, and managing events effortless for communities, creators, and enterprises worldwide.
        </p>
      </div>

      <div className="stats-grid" style={{ marginBottom: 48 }}>
        <div className="card card-body">
          <Users size={24} color="#4f46e5" style={{ marginBottom: 12 }} />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Community First</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: 6 }}>
            We empower organizers of all sizes to reach passionate audiences.
          </p>
        </div>
        <div className="card card-body">
          <ShieldCheck size={24} color="#10b981" style={{ marginBottom: 12 }} />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Trusted Platform</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: 6 }}>
            Admin-reviewed listings and transparent ticket inventory keep bookings safe.
          </p>
        </div>
        <div className="card card-body">
          <Globe size={24} color="#0ea5e9" style={{ marginBottom: 12 }} />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Global Reach</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: 6 }}>
            Host in-person conferences, concerts, workshops, or city-wide meetups.
          </p>
        </div>
        <div className="card card-body">
          <Award size={24} color="#f59e0b" style={{ marginBottom: 12 }} />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Modern Tooling</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: 6 }}>
            Real-time analytics, booking management, and instant digital confirmations.
          </p>
        </div>
      </div>
    </div>
  )
}
