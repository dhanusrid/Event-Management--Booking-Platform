import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Ticket, DollarSign, PlusCircle, Clock } from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts'
import { useApp } from '../../context/AppContext'
import { MONTHLY_REVENUE_DATA } from '../../data/mockData'
import StatCard from '../../components/StatCard'
import { formatCurrency } from '../../utils/format'

export default function OrganizerOverview() {
  const { currentUser, events, bookings } = useApp()
  const myEvents = events.filter((e) => e.organizerId === currentUser?.id)
  const myEventIds = new Set(myEvents.map((e) => e.id))
  const myBookings = bookings.filter((b) => myEventIds.has(b.eventId) && b.status === 'confirmed')
  const totalRevenue = myBookings.reduce((sum, b) => sum + b.totalPrice, 0)
  const pendingEvents = myEvents.filter((e) => e.status === 'pending').length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="page-title">Organizer Dashboard</h1>
          <p className="page-subtitle">Manage your events, track ticket sales, and monitor revenue.</p>
        </div>
        <Link to="/organizer/create" className="btn btn-primary">
          <PlusCircle size={18} /> Create New Event
        </Link>
      </div>

      <div className="stats-grid">
        <StatCard title="My Events" value={myEvents.length} subtitle="Total created" icon={Calendar} color="#4f46e5" bg="#eef2ff" />
        <StatCard title="Pending Approval" value={pendingEvents} subtitle="Under review" icon={Clock} color="#f59e0b" bg="#fffbeb" />
        <StatCard title="Tickets Sold" value={myBookings.reduce((s, b) => s + b.quantity, 0)} subtitle="Confirmed orders" icon={Ticket} color="#0ea5e9" bg="#f0f9ff" />
        <StatCard title="Total Revenue" value={formatCurrency(totalRevenue)} subtitle="From confirmed bookings" icon={DollarSign} color="#10b981" bg="#ecfdf5" />
      </div>

      <div className="card card-body">
        <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 16 }}>Monthly Revenue Trend</h2>
        <div style={{ width: '100%', height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MONTHLY_REVENUE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip formatter={(val) => formatCurrency(val)} />
              <Area type="monotone" dataKey="revenue" stroke="#4f46e5" fill="#c7d2fe" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
