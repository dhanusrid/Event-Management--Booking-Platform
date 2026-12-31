import React from 'react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../context/ToastContext'
import { formatDate, getStatusBadgeClass } from '../../utils/format'

export default function ManageUsers({ roleFilter = 'customer' }) {
  const { users, toggleUserStatus } = useApp()
  const { showToast } = useToast()

  const filtered = users.filter((u) => u.role === roleFilter)

  const handleToggle = (user) => {
    toggleUserStatus(user.id)
    showToast(`${user.name} marked as ${user.status === 'active' ? 'suspended' : 'active'}.`, 'success')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 className="page-title">
          {roleFilter === 'organizer' ? 'Manage Organizers' : 'Manage Users'}
        </h1>
        <p className="page-subtitle">
          View and manage registered {roleFilter === 'organizer' ? 'event organizers' : 'customers'}.
        </p>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                {roleFilter === 'organizer' && <th>Organization</th>}
                <th>City</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 600 }}>{u.name}</td>
                  <td>{u.email}</td>
                  {roleFilter === 'organizer' && <td>{u.organization || '—'}</td>}
                  <td>{u.city || '—'}</td>
                  <td>{formatDate(u.joinedDate)}</td>
                  <td><span className={`badge ${getStatusBadgeClass(u.status)}`}>{u.status}</span></td>
                  <td>
                    <button className="btn btn-secondary btn-sm" onClick={() => handleToggle(u)}>
                      {u.status === 'active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
