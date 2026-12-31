import React from 'react'
import { useApp } from '../../context/AppContext'
import { formatCurrency, formatDate, getStatusBadgeClass } from '../../utils/format'

export default function OrganizerBookings() {
  const { currentUser, events, bookings } = useApp()
  const myEventIds = new Set(events.filter((e) => e.organizerId === currentUser?.id).map((e) => e.id))
  const myBookings = bookings.filter((b) => myEventIds.has(b.eventId))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 className="page-title">Customer Bookings</h1>
        <p className="page-subtitle">View all ticket purchases for your hosted events.</p>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Customer</th>
                <th>Event</th>
                <th>Ticket</th>
                <th>Qty</th>
                <th>Total</th>
                <th>Booked On</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {myBookings.map((b) => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 600 }}>{b.id}</td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{b.customerName}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{b.customerEmail}</div>
                  </td>
                  <td>{b.eventTitle}</td>
                  <td>{b.ticketType}</td>
                  <td>{b.quantity}</td>
                  <td style={{ fontWeight: 600 }}>{formatCurrency(b.totalPrice)}</td>
                  <td>{formatDate(b.bookedAt)}</td>
                  <td><span className={`badge ${getStatusBadgeClass(b.status)}`}>{b.status}</span></td>
                </tr>
              ))}
              {myBookings.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 36, color: 'var(--text-muted)' }}>
                    No customer bookings yet.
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
