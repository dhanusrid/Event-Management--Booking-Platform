// Placeholder API client configuration for future backend integration.
// Currently the frontend uses mock data and localStorage.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

export async function apiRequest(endpoint, options = {}) {
  throw new Error(`Backend API integration is not enabled yet for ${endpoint}`, { cause: options })
}
