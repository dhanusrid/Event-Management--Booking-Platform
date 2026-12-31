import React, { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, CalendarX } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import EventCard from '../../components/EventCard'

export default function ExploreEventsPage({ detailsBasePath = '/events', compact = false }) {
  const { events, categories } = useApp()
  const [searchParams] = useSearchParams()

  const [search, setSearch] = useState(searchParams.get('q') || '')
  const [category, setCategory] = useState(searchParams.get('category') || 'All')
  const [sortBy, setSortBy] = useState('date')

  const filteredEvents = useMemo(() => {
    return events
      .filter((e) => e.status === 'approved')
      .filter((e) => {
        const matchesSearch =
          e.title.toLowerCase().includes(search.toLowerCase()) ||
          e.location.toLowerCase().includes(search.toLowerCase()) ||
          e.category.toLowerCase().includes(search.toLowerCase())
        const matchesCategory = category === 'All' || e.category === category
        return matchesSearch && matchesCategory
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price
        if (sortBy === 'price-desc') return b.price - a.price
        return new Date(a.date) - new Date(b.date)
      })
  }, [events, search, category, sortBy])

  return (
    <div className={compact ? '' : 'container'} style={{ padding: compact ? 0 : '40px 24px' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 className="page-title">Explore Events</h1>
        <p className="page-subtitle">Discover upcoming concerts, tech conferences, workshops, and more.</p>
      </div>

      <div className="card card-body" style={{ marginBottom: 24 }}>
        <div className="filter-bar">
          <div style={{ position: 'relative', flex: '1 1 260px' }}>
            <Search
              size={18}
              color="#64748b"
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              className="form-input"
              placeholder="Search by title, city, or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: 38 }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <SlidersHorizontal size={16} color="#64748b" />
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ width: 170 }}
            >
              <option value="All">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          <select
            className="form-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ width: 170 }}
          >
            <option value="date">Sort by: Soonest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div style={{ marginBottom: 16, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        Showing <strong>{filteredEvents.length}</strong> event{filteredEvents.length !== 1 ? 's' : ''}
      </div>

      {filteredEvents.length === 0 ? (
        <div className="card empty-state">
          <CalendarX size={42} color="#94a3b8" style={{ margin: '0 auto' }} />
          <h3>No events found</h3>
          <p>Try adjusting your search query or category filter.</p>
          <button
            className="btn btn-secondary btn-sm"
            style={{ marginTop: 16 }}
            onClick={() => { setSearch(''); setCategory('All'); }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="events-grid">
          {filteredEvents.map((evt) => (
            <EventCard key={evt.id} event={evt} detailsBasePath={detailsBasePath} />
          ))}
        </div>
      )}
    </div>
  )
}
