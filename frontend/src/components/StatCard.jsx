import React from 'react'

export default function StatCard({ title, value, subtitle, icon: Icon, color = '#4f46e5', bg = '#eef2ff' }) {
  return (
    <div className="card">
      <div className="card-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div>
          <p style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)' }}>{title}</p>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginTop: 6, color: 'var(--text)', letterSpacing: '-0.02em' }}>
            {value}
          </h3>
          {subtitle && (
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 4 }}>{subtitle}</p>
          )}
        </div>
        {Icon && (
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: bg,
              color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Icon size={24} />
          </div>
        )}
      </div>
    </div>
  )
}
