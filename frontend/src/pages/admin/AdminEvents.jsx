import React, { useState } from 'react'
import { Check, X, Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../context/ToastContext'
import ConfirmModal from '../../components/ConfirmModal'
import { formatCurrency, formatDate, getStatusBadgeClass } from '../../utils/format'

export default function AdminEvents() {
  const { events, updateEventStatus, deleteEvent } = useApp()
  const { showToast } = useToast()
  const [filter, setFilter] = useState('all')
  const [deleteId, setDeleteId] = useState(null)

  const filtered = filter === 'all' ? events : events.filter((e) => e.status === filter)

  const handleStatus = (id, status) => {
    updateEventStatus(id, status)
    showToast(`Event ${status}.`, 'success')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="page-title">Manage & Approve Events</h1>
          <p className="page-subtitle">Review submitted events, approve or reject listings.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['all', 'pending', 'approved', 'rejected'].map((st) => (
            <button
              key={st}
              className={`btn btn-sm ${filter === st ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFilter(st)}
              style={{ textTransform: 'capitalize' }}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Organizer</th>
                <th>Category</th>
                <th>Date</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <tr key={e.id}>
                  <td style={{ fontWeight: 600 }}>{e.title}</td>
                  <td>{e.organizerName}</td>
                  <td>{e.category}</td>
                  <td>{formatDate(e.date)}</td>
                  <td>{formatCurrency(e.price)}</td>
                  <td><span className={`badge ${getStatusBadgeClass(e.status)}`}>{e.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {e.status !== 'approved' && (
                        <button className="btn btn-success btn-sm" onClick={() => handleStatus(e.id, 'approved')} title="Approve">
                          <Check size={14} /> Approve
                        </button>
                      )}
                      {e.status !== 'rejected' && (
                        <button className="btn btn-secondary btn-sm" onClick={() => handleStatus(e.id, 'rejected')} title="Reject">
                          <X size={14} />
                        </button>
                      )}
                      <button className="btn btn-secondary btn-sm" style={{ color: 'var(--danger)' }} onClick={() => setDeleteId(e.id)} title="Delete">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        open={Boolean(deleteId)}
        title="Delete Event"
        message="Are you sure you want to permanently remove this event from the platform?"
        confirmText="Delete"
        danger
        onConfirm={() => {
          deleteEvent(deleteId)
          showToast('Event deleted.', 'success')
          setDeleteId(null)
        }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
