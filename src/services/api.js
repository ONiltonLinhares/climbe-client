import { useAuthStore } from '@/stores/auth'
import router from '@/router'

const API_BASE_URL = 'https://sua-api.com/api' // URL da sua API

/**
 * Função wrapper centralizada para todas as chamadas da API usando fetch.
 * @param {string} endpoint - O endpoint da API (ex: '/login').
 * @param {RequestInit} options - As opções da requisição fetch (method, body, etc.).
 * @returns {Promise<any>} Os dados da resposta em formato JSON.
 */
async function apiFetch(endpoint, options = {}) {
  const authStore = useAuthStore()

  // 1. Replicando o Interceptor de Requisição
  // Monta os cabeçalhos, incluindo o token JWT se estiver disponível
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...options.headers,
  }

  if (authStore.token) {
    headers['Authorization'] = `Bearer ${authStore.token}`
  }

  // Monta a configuração final para a chamada fetch
  const config = {
    ...options,
    headers,
  }

  // Faz a chamada fetch para a URL completa
  const response = await fetch(`${API_BASE_URL}${endpoint}`, config)

  // 2. Replicando o Interceptor de Resposta
  // Se a resposta for 401 (Não Autorizado), faz o logout e redireciona
  if (response.status === 401) {
    authStore.logout()
    router.push('/')
    // Lança um erro para interromper o fluxo
    throw new Error('Sessão expirada. Por favor, faça login novamente.')
  }

  // O fetch não rejeita a promessa em erros HTTP (4xx, 5xx), então verificamos manualmente
  if (!response.ok) {
    // Tenta obter uma mensagem de erro do corpo da resposta, senão usa o statusText
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.message || response.statusText)
  }

  // Se a resposta for bem-sucedida, retorna os dados em JSON
  // Verifica se a resposta tem corpo antes de tentar converter para JSON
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
