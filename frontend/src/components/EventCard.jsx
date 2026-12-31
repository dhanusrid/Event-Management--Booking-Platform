import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, Heart, Ticket } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { formatCurrency, formatDate } from '../utils/format'

export default function EventCard({ event, detailsBasePath = '/events' }) {
  const { favourites, toggleFavourite } = useApp()
  const { showToast } = useToast()
  const isFav = favourites.includes(event.id)

  const handleFav = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavourite(event.id)
    showToast(isFav ? 'Removed from favourites' : 'Added to favourites', 'success')
  }

  return (
    <div className="card event-card">
      <div className="event-card-media">
        <img src={event.image} alt={event.title} loading="lazy" />
        <span className="badge badge-primary event-card-category">{event.category}</span>
        <button
          className={`event-card-fav ${isFav ? 'active' : ''}`}
          onClick={handleFav}
          aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'}
        >
          <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="event-card-body">
        <h3 className="event-card-title">{event.title}</h3>
        <div className="event-meta">
          <div className="event-meta-row">
            <Calendar size={14} />
            <span>{formatDate(event.date)} · {event.time}</span>
          </div>
          <div className="event-meta-row">
            <MapPin size={14} />
            <span>{event.location}</span>
          </div>
          <div className="event-meta-row">
            <Ticket size={14} />
            <span>{event.availableTickets} tickets left</span>
          </div>
        </div>
        <div className="event-card-footer">
          <div className="event-price">
            {event.price === 0 ? 'Free' : formatCurrency(event.price)}{' '}
            {event.price > 0 && <span>/ ticket</span>}
          </div>
          <Link to={`${detailsBasePath}/${event.id}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}
