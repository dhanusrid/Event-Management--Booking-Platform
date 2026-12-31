import React from 'react'
import { Heart } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import EventCard from '../../components/EventCard'

export default function FavouriteEvents() {
  const { events, favourites } = useApp()
  const favEvents = events.filter((e) => favourites.includes(e.id))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 className="page-title">Favourite Events</h1>
        <p className="page-subtitle">Events you have saved to book later.</p>
      </div>

      {favEvents.length === 0 ? (
        <div className="card empty-state">
          <Heart size={40} color="#94a3b8" style={{ margin: '0 auto' }} />
          <h3>No favourites yet</h3>
          <p>Tap the heart icon on any event card to save it here.</p>
        </div>
      ) : (
        <div className="events-grid">
          {favEvents.map((evt) => (
            <EventCard key={evt.id} event={evt} detailsBasePath="/customer/events" />
          ))}
        </div>
      )}
    </div>
  )
}
