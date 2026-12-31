import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function ProtectedRoute({ children, allowedRoles }) {
  const { currentUser } = useApp()
  const location = useLocation()

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    const redirectMap = {
      customer: '/customer',
      organizer: '/organizer',
      admin: '/admin'
    }
    return <Navigate to={redirectMap[currentUser.role] || '/'} replace />
  }

  return children
}
