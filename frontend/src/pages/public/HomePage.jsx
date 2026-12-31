import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Search,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Ticket,
  BarChart3,
  Music,
  Cpu,
  Briefcase,
  Camera,
  Trophy,
  TrendingUp
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import EventCard from '../../components/EventCard'

const CATEGORY_ICONS = {
  Music: Music,
  Technology: Cpu,
  Workshops: Camera,
  Business: Briefcase,
  Sports: Trophy,
  Marketing: TrendingUp
}

export default function HomePage() {
  const { events, categories } = useApp()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const approvedEvents = events.filter((e) => e.status === 'approved')
  const featuredEvents = approvedEvents.filter((e) => e.featured).slice(0, 4)

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(`/events${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`)
  }

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="hero-badge">
              <Sparkles size={14} /> Discover & Book Experiences Effortlessly
            </span>
            <h1>Find unforgettable events happening around you.</h1>
            <p>
              From live music concerts and global tech conferences to hands-on developer workshops — book your seat in seconds or host your own event with EventSphere.
            </p>
            <form onSubmit={handleSearch} className="hero-search">
              <div style={{ display: 'flex', alignItems: 'center', flex: 1, paddingLeft: 10 }}>
                <Search size={18} color="#64748b" />
                <input
                  type="text"
                  placeholder="Search concerts, workshops, conferences..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Explore Events
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section style={{ background: '#fff', borderBottom: '1px solid var(--border)', padding: '28px 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20, textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>500+</div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Live Events Hosted</div>
          </div>
          <div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>45K+</div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Tickets Booked</div>
          </div>
          <div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>120+</div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Verified Organizers</div>
          </div>
          <div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>4.9/5</div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Attendee Rating</div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '64px 0 32px' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>
            <div>
              <h2 className="section-heading">Browse by Category</h2>
              <p className="section-subheading">Explore curated experiences tailored to your interests.</p>
            </div>
            <Link to="/events" className="btn btn-secondary btn-sm">
              All Categories <ArrowRight size={15} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
            {categories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.name] || Sparkles
              return (
                <Link
                  key={cat.id}
                  to={`/events?category=${encodeURIComponent(cat.name)}`}
                  className="card"
                  style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10, transition: 'transform 0.15s ease, box-shadow 0.15s ease' }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 10,
                      background: 'var(--primary-light)',
                      color: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <div style={{ fontWeight: 700 }}>{cat.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{cat.description}</div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section style={{ padding: '40px 0 64px' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>
            <div>
              <h2 className="section-heading">Featured Events</h2>
              <p className="section-subheading">Handpicked upcoming events selling fast right now.</p>
            </div>
            <Link to="/events" className="btn btn-primary btn-sm">
              Explore All Events <ArrowRight size={15} />
            </Link>
          </div>
          <div className="events-grid">
            {featuredEvents.map((evt) => (
              <EventCard key={evt.id} event={evt} />
            ))}
          </div>
        </div>
      </section>

      {/* Why EventSphere */}
      <section style={{ background: '#fff', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '64px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 40px' }}>
            <h2 className="section-heading">Why choose EventSphere?</h2>
            <p className="section-subheading" style={{ margin: '8px auto 0' }}>
              A modern platform built for both attendees seeking great events and organizers scaling their ticket sales.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            <div className="card card-body">
              <div style={{ width: 44, height: 44, borderRadius: 10, background: '#eef2ff', color: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                <Ticket size={22} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 6 }}>Instant Ticket Booking</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Select ticket tiers, check live availability, and receive unique booking IDs immediately.
              </p>
            </div>
            <div className="card card-body">
              <div style={{ width: 44, height: 44, borderRadius: 10, background: '#ecfdf5', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                <ShieldCheck size={22} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 6 }}>Verified Events</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Every event goes through admin moderation so attendees can book with confidence.
              </p>
            </div>
            <div className="card card-body">
              <div style={{ width: 44, height: 44, borderRadius: 10, background: '#f0f9ff', color: '#0ea5e9', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                <BarChart3 size={22} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 6 }}>Organizer Analytics</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Track real-time revenue, ticket inventory, and customer bookings from one clean dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '64px 0 0' }}>
        <div className="container">
          <div
            style={{
              background: 'linear-gradient(135deg, #4f46e5, #0ea5e9)',
              borderRadius: 'var(--radius-lg)',
              padding: '48px 36px',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 24
            }}
          >
            <div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Ready to host your next event?</h2>
              <p style={{ marginTop: 8, color: '#e0e7ff', maxWidth: 520 }}>
                Create your organizer account today and publish your event to thousands of attendees in minutes.
              </p>
            </div>
            <Link to="/register" className="btn btn-lg" style={{ background: '#fff', color: '#4f46e5' }}>
              Get Started Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
