import { useAuthStore } from '@/stores/auth'
import router from '@/router'

const API_BASE_URL = 'http://localhost:3000'

/**
 * @param {string} endpoint
 * @param {RequestInit} options
 * @returns {Promise<any>}
 */
async function apiFetch(endpoint, options = {}) {
  const authStore = useAuthStore()

  // Monta os cabeçalhos, incluindo o token JWT se estiver disponível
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

  // Se a resposta for 401 (Não Autorizado), faz o logout e redireciona
  if (response.status === 401) {
    authStore.logout()
    router.push('/')
    throw new Error('Sessão expirada. Por favor, faça login novamente.')
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.message || response.statusText)
  }

  if (response.status === 204 || response.headers.get('content-length') === '0') {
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
