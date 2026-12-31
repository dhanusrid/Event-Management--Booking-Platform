export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(Number(amount) || 0)
}

export const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

export const generateBookingId = () => {
  const num = Math.floor(100000 + Math.random() * 900000)
  return `EVT-${new Date().getFullYear()}-${num}`
}

export const generateId = (prefix = 'id') => {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`
}

export const getStatusBadgeClass = (status) => {
  const s = (status || '').toLowerCase()
  if (['approved', 'confirmed', 'active', 'published'].includes(s)) return 'badge-success'
  if (['pending'].includes(s)) return 'badge-warning'
  if (['rejected', 'cancelled', 'suspended', 'inactive'].includes(s)) return 'badge-danger'
  return 'badge-neutral'
}
