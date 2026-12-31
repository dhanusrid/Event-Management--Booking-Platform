import React, { useState } from 'react'
import { Ticket, XCircle } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../context/ToastContext'
import ConfirmModal from '../../components/ConfirmModal'
import { formatCurrency, formatDate, getStatusBadgeClass } from '../../utils/format'

export default function MyBookings({ mode = 'all' }) {
  const { currentUser, bookings, cancelBooking } = useApp()
  const { showToast } = useToast()
  const [cancelId, setCancelId] = useState(null)

  const myBookings = bookings
    .filter((b) => b.userId === currentUser?.id)
    .filter((b) => (mode === 'active' ? b.status === 'confirmed' : true))

  const handleConfirmCancel = () => {
    cancelBooking(cancelId)
    showToast('Booking cancelled and tickets released.', 'success')
    setCancelId(null)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 className="page-title">{mode === 'active' ? 'My Bookings' : 'Booking History'}</h1>
        <p className="page-subtitle">
          {mode === 'active'
            ? 'Manage your active ticket bookings.'
            : 'Review all past, confirmed, and cancelled bookings.'}
        </p>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Event</th>
                <th>Ticket Type</th>
                <th>Event Date</th>
                <th>Qty</th>
                <th>Total</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {myBookings.map((b) => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 600 }}>{b.id}</td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{b.eventTitle}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{b.eventLocation}</div>
                  </td>
                  <td>{b.ticketType}</td>
                  <td>{formatDate(b.eventDate)}</td>
                  <td>{b.quantity}</td>
                  <td style={{ fontWeight: 600 }}>{formatCurrency(b.totalPrice)}</td>
                  <td><span className={`badge ${getStatusBadgeClass(b.status)}`}>{b.status}</span></td>
                  <td>
                    {b.status === 'confirmed' ? (
                      <button className="btn btn-secondary btn-sm" onClick={() => setCancelId(b.id)}>
                        <XCircle size={14} /> Cancel
                      </button>
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
              {myBookings.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                    <Ticket size={32} style={{ margin: '0 auto 8px', opacity: 0.5 }} />
                    <div>No bookings found.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        open={Boolean(cancelId)}
        title="Cancel Booking"
        message={`Are you sure you want to cancel booking ${cancelId}? Your tickets will be released back to availability.`}
        confirmText="Yes, Cancel Booking"
        danger
        onConfirm={handleConfirmCancel}
        onCancel={() => setCancelId(null)}
      />
    </div>
  )
}
