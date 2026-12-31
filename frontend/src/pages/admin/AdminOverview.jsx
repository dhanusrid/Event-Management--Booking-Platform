import React from 'react'
import { Users, Calendar, Ticket, DollarSign, Clock } from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts'
import { useApp } from '../../context/AppContext'
import { MONTHLY_REVENUE_DATA } from '../../data/mockData'
import StatCard from '../../components/StatCard'
import { formatCurrency } from '../../utils/format'

export default function AdminOverview() {
  const { users, events, bookings } = useApp()
  const confirmed = bookings.filter((b) => b.status === 'confirmed')
  const totalRevenue = confirmed.reduce((sum, b) => sum + b.totalPrice, 0)
  const pendingEvents = events.filter((e) => e.status === 'pending').length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1 className="page-title">Admin Overview</h1>
        <p className="page-subtitle">Platform-wide metrics, pending approvals, and revenue analytics.</p>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Users" value={users.length} subtitle="Registered accounts" icon={Users} color="#4f46e5" bg="#eef2ff" />
        <StatCard title="Total Events" value={events.length} subtitle={`${pendingEvents} pending review`} icon={Calendar} color="#0ea5e9" bg="#f0f9ff" />
        <StatCard title="Confirmed Bookings" value={confirmed.length} subtitle="Across all events" icon={Ticket} color="#f59e0b" bg="#fffbeb" />
        <StatCard title="Platform Revenue" value={formatCurrency(totalRevenue)} subtitle="Gross ticket sales" icon={DollarSign} color="#10b981" bg="#ecfdf5" />
      </div>

      {pendingEvents > 0 && (
        <div className="card card-body" style={{ borderLeft: '4px solid #f59e0b', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Clock size={20} color="#f59e0b" />
          <span style={{ fontSize: '0.92rem' }}>
            You have <strong>{pendingEvents}</strong> event{pendingEvents !== 1 ? 's' : ''} waiting for admin approval.
          </span>
        </div>
      )}

      <div className="charts-grid">
        <div className="card card-body">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 16 }}>Revenue Growth</h3>
          <div style={{ width: '100%', height: 260 }}>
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
        <div className="card card-body">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 16 }}>Monthly Bookings</h3>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_REVENUE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Bar dataKey="bookings" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
