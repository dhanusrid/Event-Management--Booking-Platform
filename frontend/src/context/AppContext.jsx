import React, { createContext, useContext, useState, useEffect } from 'react'
import {
  INITIAL_EVENTS,
  INITIAL_USERS,
  INITIAL_BOOKINGS,
  INITIAL_CATEGORIES,
  INITIAL_NOTIFICATIONS
} from '../data/mockData'
import { generateBookingId, generateId } from '../utils/format'

const AppContext = createContext(null)

const loadStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function AppProvider({ children }) {
  const [events, setEvents] = useState(() => loadStorage('es_events', INITIAL_EVENTS))
  const [users, setUsers] = useState(() => loadStorage('es_users', INITIAL_USERS))
  const [bookings, setBookings] = useState(() => loadStorage('es_bookings', INITIAL_BOOKINGS))
  const [categories, setCategories] = useState(() => loadStorage('es_categories', INITIAL_CATEGORIES))
  const [favourites, setFavourites] = useState(() => loadStorage('es_favourites', ['evt-1', 'evt-3']))
  const [notifications, setNotifications] = useState(() => loadStorage('es_notifications', INITIAL_NOTIFICATIONS))
  const [currentUser, setCurrentUser] = useState(() => loadStorage('es_current_user', null))

  useEffect(() => {
    localStorage.setItem('es_events', JSON.stringify(events))
  }, [events])

  useEffect(() => {
    localStorage.setItem('es_users', JSON.stringify(users))
  }, [users])

  useEffect(() => {
    localStorage.setItem('es_bookings', JSON.stringify(bookings))
  }, [bookings])

  useEffect(() => {
    localStorage.setItem('es_categories', JSON.stringify(categories))
  }, [categories])

  useEffect(() => {
    localStorage.setItem('es_favourites', JSON.stringify(favourites))
  }, [favourites])

  useEffect(() => {
    localStorage.setItem('es_notifications', JSON.stringify(notifications))
  }, [notifications])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('es_current_user', JSON.stringify(currentUser))
    } else {
      localStorage.removeItem('es_current_user')
    }
  }, [currentUser])

  const login = (email, password) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    )
    if (!found) return { ok: false, error: 'Invalid email or password.' }
    if (found.status === 'suspended') return { ok: false, error: 'This account has been suspended.' }
    setCurrentUser(found)
    return { ok: true, user: found }
  }

  const register = ({ name, email, password, role, phone, city, organization }) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())
    if (exists) return { ok: false, error: 'An account with this email already exists.' }
    const newUser = {
      id: generateId('user'),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: role || 'customer',
      phone: phone || '',
      city: city || '',
      organization: organization || (role === 'organizer' ? `${name.trim()} Events` : undefined),
      status: 'active',
      joinedDate: new Date().toISOString().split('T')[0]
    }
    setUsers((prev) => [newUser, ...prev])
    setCurrentUser(newUser)
    return { ok: true, user: newUser }
  }

  const logout = () => {
    setCurrentUser(null)
  }

  const updateProfile = (userId, updates) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, ...updates } : u)))
    if (currentUser && currentUser.id === userId) {
      setCurrentUser((prev) => ({ ...prev, ...updates }))
    }
  }

  const toggleUserStatus = (userId) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u
      )
    )
  }

  const toggleFavourite = (eventId) => {
    setFavourites((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    )
  }

  const createEvent = (eventData) => {
    const newEvent = {
      ...eventData,
      id: generateId('evt'),
      organizerId: currentUser?.id || 'user-org-1',
      organizerName: currentUser?.organization || currentUser?.name || 'Organizer',
      status: currentUser?.role === 'admin' ? 'approved' : 'pending',
      featured: false,
      totalTickets: Number(eventData.availableTickets) || 100,
      availableTickets: Number(eventData.availableTickets) || 100,
      price: Number(eventData.price) || 0,
      ticketTypes: eventData.ticketTypes?.length
        ? eventData.ticketTypes
        : [
            {
              id: generateId('tkt'),
              name: 'General Admission',
              price: Number(eventData.price) || 0,
              quantity: Number(eventData.availableTickets) || 100
            }
          ]
    }
    setEvents((prev) => [newEvent, ...prev])
    setNotifications((prev) => [
      {
        id: generateId('notif'),
        title: 'New Event Created',
        message: `${newEvent.title} has been submitted (${newEvent.status}).`,
        time: 'Just now',
        read: false
      },
      ...prev
    ])
    return newEvent
  }

  const updateEvent = (eventId, updates) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === eventId ? { ...e, ...updates } : e))
    )
  }

  const deleteEvent = (eventId) => {
    setEvents((prev) => prev.filter((e) => e.id !== eventId))
  }

  const updateEventStatus = (eventId, status) => {
    setEvents((prev) => prev.map((e) => (e.id === eventId ? { ...e, status } : e)))
  }

  const createBooking = ({ eventId, ticketType, quantity, unitPrice }) => {
    const evt = events.find((e) => e.id === eventId)
    if (!evt) return { ok: false, error: 'Event not found.' }
    const qty = Number(quantity)
    if (qty < 1) return { ok: false, error: 'Please select at least 1 ticket.' }
    if (qty > evt.availableTickets) {
      return { ok: false, error: `Only ${evt.availableTickets} tickets available.` }
    }
    const bookingId = generateBookingId()
    const newBooking = {
      id: bookingId,
      eventId: evt.id,
      eventTitle: evt.title,
      eventDate: evt.date,
      eventLocation: evt.location,
      userId: currentUser?.id || 'guest',
      customerName: currentUser?.name || 'Guest User',
      customerEmail: currentUser?.email || 'guest@example.com',
      ticketType: ticketType || 'General Admission',
      quantity: qty,
      unitPrice: Number(unitPrice ?? evt.price),
      totalPrice: qty * Number(unitPrice ?? evt.price),
      status: 'confirmed',
      bookedAt: new Date().toISOString().split('T')[0]
    }
    setBookings((prev) => [newBooking, ...prev])
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? { ...e, availableTickets: Math.max(0, e.availableTickets - qty) }
          : e
      )
    )
    setNotifications((prev) => [
      {
        id: generateId('notif'),
        title: 'Booking Confirmed',
        message: `Booking ${bookingId} for ${evt.title} (${qty} ticket${qty > 1 ? 's' : ''}) confirmed.`,
        time: 'Just now',
        read: false
      },
      ...prev
    ])
    return { ok: true, booking: newBooking }
  }

  const cancelBooking = (bookingId) => {
    const booking = bookings.find((b) => b.id === bookingId)
    if (!booking || booking.status === 'cancelled') return
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    )
    setEvents((prev) =>
      prev.map((e) =>
        e.id === booking.eventId
          ? { ...e, availableTickets: e.availableTickets + booking.quantity }
          : e
      )
    )
  }

  const addCategory = (name, description) => {
    const newCat = { id: generateId('cat'), name: name.trim(), description: description.trim() }
    setCategories((prev) => [...prev, newCat])
  }

  const deleteCategory = (catId) => {
    setCategories((prev) => prev.filter((c) => c.id !== catId))
  }

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  return (
    <AppContext.Provider
      value={{
        events,
        users,
        bookings,
        categories,
        favourites,
        notifications,
        currentUser,
        login,
        register,
        logout,
        updateProfile,
        toggleUserStatus,
        toggleFavourite,
        createEvent,
        updateEvent,
        deleteEvent,
        updateEventStatus,
        createBooking,
        cancelBooking,
        addCategory,
        deleteCategory,
        markAllNotificationsRead
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
