import { useAuthStore } from '@/stores/auth/auth'
import router from '@/router'

const API_BASE_URL = 'https://climbe-backend-mz1c.onrender.com/api'
// const API_BASE_URL = 'http://localhost:3000/api'
async function apiFetch(endpoint, options = {}) {
  const authStore = useAuthStore()

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...options.headers,
  }

  if (authStore.token) {
    headers['Authorization'] = `Bearer ${authStore.token}`
  }

  const config = {
    ...options,
    headers,
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config)

  if (response.status === 401) {
    authStore.logout()
    router.push('/')
    throw new Error('Sua sessão expirou. Por favor, faça login novamente.')
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.message || `Erro de servidor: ${response.status}`)
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export const api = {
  get(endpoint, options) {
    return apiFetch(endpoint, { ...options, method: 'GET' })
  },
  post(endpoint, data, options) {
    return apiFetch(endpoint, { ...options, method: 'POST', body: JSON.stringify(data) })
  },
  put(endpoint, data, options) {
    return apiFetch(endpoint, { ...options, method: 'PUT', body: JSON.stringify(data) })
  },
  delete(endpoint, options) {
    return apiFetch(endpoint, { ...options, method: 'DELETE' })
  },
}
