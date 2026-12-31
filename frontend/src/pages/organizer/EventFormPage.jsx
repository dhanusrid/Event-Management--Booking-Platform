import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Save, ArrowLeft } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../context/ToastContext'

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80'

export default function EventFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { events, categories, createEvent, updateEvent } = useApp()
  const { showToast } = useToast()

  const [form, setForm] = useState({
    title: '',
    category: categories[0]?.name || 'Technology',
    date: '',
    time: '18:00',
    location: '',
    city: '',
    price: 50,
    availableTickets: 100,
    image: DEFAULT_IMAGE,
    description: ''
  })

  useEffect(() => {
    if (isEdit) {
      const existing = events.find((e) => e.id === id)
      if (existing) {
        setForm({
          title: existing.title,
          category: existing.category,
          date: existing.date,
          time: existing.time,
          location: existing.location,
          city: existing.city || '',
          price: existing.price,
          availableTickets: existing.availableTickets,
          image: existing.image || DEFAULT_IMAGE,
          description: existing.description || ''
        })
      }
    }
  }, [isEdit, id, events])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.date || !form.location.trim()) {
      showToast('Please fill in all required fields.', 'error')
      return
    }
    if (isEdit) {
      updateEvent(id, {
        ...form,
        price: Number(form.price),
        availableTickets: Number(form.availableTickets)
      })
      showToast('Event updated successfully.', 'success')
    } else {
      createEvent(form)
      showToast('Event created and submitted for approval.', 'success')
    }
    navigate('/organizer/events')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 780 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="btn btn-ghost btn-icon" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="page-title">{isEdit ? 'Edit Event' : 'Create New Event'}</h1>
          <p className="page-subtitle">
            {isEdit ? 'Update event details, pricing, and ticket availability.' : 'Fill in the details below to publish a new event.'}
          </p>
        </div>
      </div>

      <div className="card card-body">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Event Title *</label>
            <input
              className="form-input"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Cloud Architecture Summit 2027"
              required
            />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select
                className="form-select"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Venue / Location *</label>
              <input
                className="form-input"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="Convention Center, City"
                required
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input
                type="date"
                className="form-input"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Start Time *</label>
              <input
                type="time"
                className="form-input"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Ticket Price (USD) *</label>
              <input
                type="number"
                min={0}
                className="form-input"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Available Tickets *</label>
              <input
                type="number"
                min={1}
                className="form-input"
                value={form.availableTickets}
                onChange={(e) => setForm({ ...form, availableTickets: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Banner Image URL</label>
            <input
              className="form-input"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              placeholder="https://..."
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe what attendees can expect..."
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/organizer/events')}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={16} /> {isEdit ? 'Save Changes' : 'Create Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
