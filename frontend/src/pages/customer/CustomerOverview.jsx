import React from 'react'
import { Link } from 'react-router-dom'
import { Ticket, Heart, DollarSign, Calendar, ArrowRight } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import StatCard from '../../components/StatCard'
import { formatCurrency, formatDate, getStatusBadgeClass } from '../../utils/format'

export default function CustomerOverview() {
  const { currentUser, bookings, favourites, events } = useApp()
  const myBookings = bookings.filter((b) => b.userId === currentUser?.id)
  const confirmed = myBookings.filter((b) => b.status === 'confirmed')
  const totalSpent = confirmed.reduce((sum, b) => sum + b.totalPrice, 0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1 className="page-title">Welcome back, {currentUser?.name?.split(' ')[0]}!</h1>
        <p className="page-subtitle">Here&apos;s a summary of your upcoming events and bookings.</p>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Confirmed Bookings"
          value={confirmed.length}
          subtitle="Active tickets"
          icon={Ticket}
          color="#4f46e5"
          bg="#eef2ff"
        />
        <StatCard
          title="Total Spent"
          value={formatCurrency(totalSpent)}
          subtitle="Confirmed orders"
          icon={DollarSign}
          color="#10b981"
          bg="#ecfdf5"
        />
        <StatCard
          title="Favourite Events"
          value={favourites.length}
          subtitle="Saved for later"
          icon={Heart}
          color="#ef4444"
          bg="#fef2f2"
        />
        <StatCard
          title="Available Events"
          value={events.filter((e) => e.status === 'approved').length}
          subtitle="Open for booking"
          icon={Calendar}
          color="#0ea5e9"
          bg="#f0f9ff"
        />
      </div>

      <div className="card">
        <div className="card-header">
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Recent Bookings</h2>
          <Link to="/customer/bookings" className="btn btn-ghost btn-sm">
            View All <ArrowRight size={15} />
          </Link>
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Event</th>
                <th>Date</th>
                <th>Qty</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {myBookings.slice(0, 5).map((b) => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 600 }}>{b.id}</td>
                  <td>{b.eventTitle}</td>
                  <td>{formatDate(b.eventDate)}</td>
                  <td>{b.quantity}</td>
                  <td style={{ fontWeight: 600 }}>{formatCurrency(b.totalPrice)}</td>
                  <td><span className={`badge ${getStatusBadgeClass(b.status)}`}>{b.status}</span></td>
                </tr>
              ))}
              {myBookings.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 28 }}>
                    No bookings yet. <Link to="/customer/browse" style={{ color: 'var(--primary)', fontWeight: 600 }}>Browse events</Link> to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
