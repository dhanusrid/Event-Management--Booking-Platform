import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { PlusCircle, Edit, Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../context/ToastContext'
import ConfirmModal from '../../components/ConfirmModal'
import { formatCurrency, formatDate, getStatusBadgeClass } from '../../utils/format'

export default function ManageEvents() {
  const { currentUser, events, deleteEvent } = useApp()
  const { showToast } = useToast()
  const [deleteId, setDeleteId] = useState(null)

  const myEvents = events.filter((e) => e.organizerId === currentUser?.id)

  const handleDelete = () => {
    deleteEvent(deleteId)
    showToast('Event deleted.', 'success')
    setDeleteId(null)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="page-title">Manage Events</h1>
          <p className="page-subtitle">View, edit, or remove your events.</p>
        </div>
        <Link to="/organizer/create" className="btn btn-primary">
          <PlusCircle size={18} /> Create Event
        </Link>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Category</th>
                <th>Date</th>
                <th>Price</th>
                <th>Tickets Left</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {myEvents.map((e) => (
                <tr key={e.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{e.title}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{e.location}</div>
                  </td>
                  <td>{e.category}</td>
                  <td>{formatDate(e.date)}</td>
                  <td style={{ fontWeight: 600 }}>{formatCurrency(e.price)}</td>
                  <td>{e.availableTickets}</td>
                  <td><span className={`badge ${getStatusBadgeClass(e.status)}`}>{e.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <Link to={`/organizer/edit/${e.id}`} className="btn btn-secondary btn-sm">
                        <Edit size={14} /> Edit
                      </Link>
                      <button className="btn btn-secondary btn-sm" style={{ color: 'var(--danger)' }} onClick={() => setDeleteId(e.id)}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {myEvents.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: 36, color: 'var(--text-muted)' }}>
                    You haven&apos;t created any events yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        open={Boolean(deleteId)}
        title="Delete Event"
        message="Are you sure you want to permanently delete this event?"
        confirmText="Delete"
        danger
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
