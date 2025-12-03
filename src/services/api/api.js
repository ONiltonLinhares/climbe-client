import { useAuthStore } from '@/stores/auth/auth'
import router from '@/router'

const API_BASE_URL = 'https://climbe-backend-1.onrender.com/api'
// const API_BASE_URL = 'http://localhost:3000/api'
async function apiFetch(endpoint, options = {}) {
  const authStore = useAuthStore()

  const headers = {
    Accept: 'application/json',
    ...options.headers,
  }
  let finalBody = options.body
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
    if (options.body) {
      finalBody = JSON.stringify(options.body)
    }
  } else {
    delete headers['Content-Type']
  }
  if (authStore.token) {
    headers['Authorization'] = `Bearer ${authStore.token}`
  }

  const config = {
    ...options,
    headers,
    body: finalBody,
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

  if (options.responseType === 'blob') {
    return response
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
    // Passa o objeto data diretamente para options.body
    return apiFetch(endpoint, { ...options, method: 'POST', body: data })
  },
  put(endpoint, data, options) {
    // Passa o objeto data diretamente para options.body
    return apiFetch(endpoint, { ...options, method: 'PUT', body: data })
  },
  delete(endpoint, options) {
    return apiFetch(endpoint, { ...options, method: 'DELETE' })
  },
}
