import React, { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../context/ToastContext'
import { formatCurrency, generateId } from '../../utils/format'

export default function ManageTickets() {
  const { currentUser, events, updateEvent } = useApp()
  const { showToast } = useToast()
  const myEvents = events.filter((e) => e.organizerId === currentUser?.id)
  const [selectedEventId, setSelectedEventId] = useState(myEvents[0]?.id || '')
  const [tierForm, setTierForm] = useState({ name: '', price: 50, quantity: 50 })

  const activeEvent = myEvents.find((e) => e.id === selectedEventId)

  const handleAddTier = (e) => {
    e.preventDefault()
    if (!activeEvent || !tierForm.name.trim()) return
    const nextTiers = [
      ...(activeEvent.ticketTypes || []),
      { id: generateId('tkt'), name: tierForm.name.trim(), price: Number(tierForm.price), quantity: Number(tierForm.quantity) }
    ]
    updateEvent(activeEvent.id, { ticketTypes: nextTiers })
    setTierForm({ name: '', price: 50, quantity: 50 })
    showToast('Ticket tier added.', 'success')
  }

  const handleRemoveTier = (tierId) => {
    if (!activeEvent) return
    const nextTiers = (activeEvent.ticketTypes || []).filter((t) => t.id !== tierId)
    updateEvent(activeEvent.id, { ticketTypes: nextTiers })
    showToast('Ticket tier removed.', 'success')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 className="page-title">Manage Ticket Types</h1>
        <p className="page-subtitle">Configure pricing tiers and ticket quantities for your events.</p>
      </div>

      <div className="card card-body">
        <div className="form-group" style={{ maxWidth: 360 }}>
          <label className="form-label">Select Event</label>
          <select
            className="form-select"
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
          >
            {myEvents.map((ev) => (
              <option key={ev.id} value={ev.id}>{ev.title}</option>
            ))}
          </select>
        </div>
      </div>

      {activeEvent && (
        <div className="charts-grid" style={{ alignItems: 'start' }}>
          <div className="card">
            <div className="card-header">
              <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>Current Ticket Tiers</h3>
            </div>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Tier Name</th>
                    <th>Price</th>
                    <th>Allocation</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {(activeEvent.ticketTypes || []).map((t) => (
                    <tr key={t.id}>
                      <td style={{ fontWeight: 600 }}>{t.name}</td>
                      <td>{formatCurrency(t.price)}</td>
                      <td>{t.quantity}</td>
                      <td>
                        <button
                          className="btn btn-ghost btn-icon"
                          style={{ color: 'var(--danger)' }}
                          onClick={() => handleRemoveTier(t.id)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card card-body">
            <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 14 }}>Add Ticket Tier</h3>
            <form onSubmit={handleAddTier} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="form-group">
                <label className="form-label">Tier Name</label>
                <input
                  className="form-input"
                  value={tierForm.name}
                  onChange={(e) => setTierForm({ ...tierForm, name: e.target.value })}
                  placeholder="e.g. Early Bird, VIP"
                  required
                />
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Price (USD)</label>
                  <input
                    type="number"
                    min={0}
                    className="form-input"
                    value={tierForm.price}
                    onChange={(e) => setTierForm({ ...tierForm, price: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Quantity</label>
                  <input
                    type="number"
                    min={1}
                    className="form-input"
                    value={tierForm.quantity}
                    onChange={(e) => setTierForm({ ...tierForm, quantity: e.target.value })}
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary">
                <Plus size={16} /> Add Tier
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
