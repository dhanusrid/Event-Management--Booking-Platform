import React, { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  Calendar,
  MapPin,
  Clock,
  Ticket,
  Heart,
  ArrowLeft,
  CheckCircle2,
  User
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../context/ToastContext'
import { formatCurrency, formatDate } from '../../utils/format'

export default function EventDetailsPage({ inDashboard = false }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const { events, favourites, toggleFavourite, createBooking, currentUser } = useApp()
  const { showToast } = useToast()

  const event = events.find((e) => e.id === id)
  const [selectedTierIndex, setSelectedTierIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [confirmedBooking, setConfirmedBooking] = useState(null)

  if (!event) {
    return (
      <div className={inDashboard ? '' : 'container'} style={{ padding: '64px 24px', textAlign: 'center' }}>
        <h2>Event not found</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>The event you are looking for does not exist.</p>
        <Link to={inDashboard ? '/customer/browse' : '/events'} className="btn btn-primary" style={{ marginTop: 20 }}>
          Back to Events
        </Link>
      </div>
    )
  }

  const tiers = event.ticketTypes?.length
    ? event.ticketTypes
    : [{ id: 'default', name: 'General Admission', price: event.price, quantity: event.availableTickets }]

  const selectedTier = tiers[selectedTierIndex] || tiers[0]
  const totalPrice = selectedTier.price * quantity
  const isFav = favourites.includes(event.id)

  const handleBook = (e) => {
    e.preventDefault()
    if (!currentUser) {
      showToast('Please log in to book tickets.', 'warning')
      navigate('/login', { state: { from: `/events/${event.id}` } })
      return
    }
    const res = createBooking({
      eventId: event.id,
      ticketType: selectedTier.name,
      quantity,
      unitPrice: selectedTier.price
    })
    if (!res.ok) {
      showToast(res.error, 'error')
      return
    }
    setConfirmedBooking(res.booking)
    showToast(`Booking ${res.booking.id} confirmed!`, 'success')
  }

  return (
    <div className={inDashboard ? '' : 'container'} style={{ padding: inDashboard ? 0 : '32px 24px' }}>
      <button
        className="btn btn-ghost btn-sm"
        onClick={() => navigate(-1)}
        style={{ marginBottom: 16 }}
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.6fr) minmax(300px, 1fr)', gap: 28, alignItems: 'start' }}>
        {/* Left: Event Info */}
        <div className="card" style={{ overflow: 'hidden' }}>
          <div style={{ position: 'relative', height: 340, background: 'var(--surface-alt)' }}>
            <img src={event.image} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <span className="badge badge-primary" style={{ position: 'absolute', top: 16, left: 16 }}>
              {event.category}
            </span>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
              <h1 style={{ fontSize: '1.75rem', fontWeight: 800, lineHeight: 1.2 }}>{event.title}</h1>
              <button
                className={`btn btn-secondary btn-icon`}
                onClick={() => {
                  toggleFavourite(event.id)
                  showToast(isFav ? 'Removed from favourites' : 'Added to favourites', 'success')
                }}
                aria-label="Toggle favourite"
                style={{ color: isFav ? 'var(--danger)' : undefined }}
              >
                <Heart size={18} fill={isFav ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.92rem' }}>
                <Calendar size={18} color="#4f46e5" />
                <span>{formatDate(event.date)}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.92rem' }}>
                <Clock size={18} color="#4f46e5" />
                <span>{event.time}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.92rem' }}>
                <MapPin size={18} color="#4f46e5" />
                <span>{event.location}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.92rem' }}>
                <User size={18} color="#4f46e5" />
                <span>By {event.organizerName}</span>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 8 }}>About This Event</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{event.description}</p>
            </div>
          </div>
        </div>

        {/* Right: Booking Card */}
        <div className="card card-body" style={{ position: 'sticky', top: 92 }}>
          {confirmedBooking ? (
            <div style={{ textAlign: 'center', padding: '12px 0' }}>
              <CheckCircle2 size={48} color="#10b981" style={{ margin: '0 auto 12px' }} />
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Booking Confirmed!</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 6 }}>
                Booking ID: <strong>{confirmedBooking.id}</strong>
              </p>
              <div
                style={{
                  background: 'var(--surface-alt)',
                  borderRadius: 10,
                  padding: 14,
                  marginTop: 18,
                  textAlign: 'left',
                  fontSize: '0.88rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6
                }}
              >
                <div><strong>Event:</strong> {confirmedBooking.eventTitle}</div>
                <div><strong>Ticket:</strong> {confirmedBooking.ticketType} × {confirmedBooking.quantity}</div>
                <div><strong>Total Paid:</strong> {formatCurrency(confirmedBooking.totalPrice)}</div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                <Link to="/customer/bookings" className="btn btn-primary" style={{ flex: 1 }}>
                  My Bookings
                </Link>
                <button className="btn btn-secondary" onClick={() => setConfirmedBooking(null)}>
                  Book More
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBook} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Book Tickets</h2>
                <span className="badge badge-success">
                  <Ticket size={12} /> {event.availableTickets} left
                </span>
              </div>

              <div className="form-group">
                <label className="form-label">Ticket Type</label>
                <select
                  className="form-select"
                  value={selectedTierIndex}
                  onChange={(e) => setSelectedTierIndex(Number(e.target.value))}
                >
                  {tiers.map((t, idx) => (
                    <option key={t.id || idx} value={idx}>
                      {t.name} — {formatCurrency(t.price)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Quantity</label>
                <input
                  type="number"
                  className="form-input"
                  min={1}
                  max={event.availableTickets || 1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                />
                {quantity > event.availableTickets && (
                  <span className="form-error">Only {event.availableTickets} tickets available.</span>
                )}
              </div>

              <div
                style={{
                  borderTop: '1px solid var(--border)',
                  borderBottom: '1px solid var(--border)',
                  padding: '12px 0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>Total Amount</span>
                <span style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text)' }}>
                  {formatCurrency(totalPrice)}
                </span>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={event.availableTickets === 0 || quantity > event.availableTickets}
                style={{ width: '100%' }}
              >
                {event.availableTickets === 0 ? 'Sold Out' : 'Confirm Booking'}
              </button>
              {!currentUser && (
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                  You will be prompted to sign in before completing your booking.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
