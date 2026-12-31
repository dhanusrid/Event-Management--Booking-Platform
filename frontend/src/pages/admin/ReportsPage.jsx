import React from 'react'
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts'
import { useApp } from '../../context/AppContext'
import { MONTHLY_REVENUE_DATA } from '../../data/mockData'
import { formatCurrency } from '../../utils/format'

const COLORS = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

export default function ReportsPage() {
  const { events } = useApp()

  const categoryCounts = events.reduce((acc, ev) => {
    acc[ev.category] = (acc[ev.category] || 0) + 1
    return acc
  }, {})

  const pieData = Object.entries(categoryCounts).map(([name, value]) => ({ name, value }))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1 className="page-title">Reports & Analytics</h1>
        <p className="page-subtitle">Detailed breakdown of event categories, bookings, and revenue.</p>
      </div>

      <div className="charts-grid">
        <div className="card card-body">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 16 }}>Events by Category</h3>
          <div style={{ width: '100%', height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={95} label>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card card-body">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 16 }}>Monthly Revenue</h3>
          <div style={{ width: '100%', height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_REVENUE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip formatter={(val) => formatCurrency(val)} />
                <Bar dataKey="revenue" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
