import { useAuthStore } from '@/stores/auth/auth'
import router from '@/router'

const API_BASE_URL = 'https://climbe-backend-1.onrender.com/api'
//const API_BASE_URL = 'http://localhost:3000/api' // Ajuste conforme seu ambiente

async function apiFetch(endpoint, options = {}) {
  const authStore = useAuthStore()

  // 1. Clona os headers que vieram nas opções (se houver)
  const headers = { ...options.headers }

  // 2. A MÁGICA DA COMPATIBILIDADE:
  // Verificamos se o "body" é um FormData (arquivo) ou não.
  const isFormData = options.body instanceof FormData

  if (!isFormData) {
    // SE NÃO FOR ARQUIVO (Comportamento Antigo):
    // Força JSON, garantindo que Login e outros cadastros continuem funcionando.
    headers['Content-Type'] = 'application/json'
    headers['Accept'] = 'application/json'
  }
  // SE FOR ARQUIVO: Não definimos Content-Type, o navegador define 'multipart/form-data' sozinho.

  // 3. Injeção do Token (Mantido igual ao original)
  if (authStore.token) {
    headers['Authorization'] = `Bearer ${authStore.token}`
  }

  const config = {
    ...options,
    headers,
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config)

  // 4. Tratamento de Sessão Expirada (Mantido igual)
  if (response.status === 401) {
    authStore.logout()
    router.push('/')
    throw new Error('Sua sessão expirou. Por favor, faça login novamente.')
  }

  // 5. Tratamento de Erros (Mantido igual)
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
    // Verifica se é FormData
    const isFormData = data instanceof FormData
    
    return apiFetch(endpoint, { 
      ...options, 
      method: 'POST', 
      // SE for arquivo, manda direto. SE NÃO, transforma em string JSON (comportamento padrão)
      body: isFormData ? data : JSON.stringify(data) 
    })
  },
  
  put(endpoint, data, options) {
    const isFormData = data instanceof FormData
    return apiFetch(endpoint, { 
      ...options, 
      method: 'PUT', 
      body: isFormData ? data : JSON.stringify(data) 
    })
  },
  
  delete(endpoint, options) {
    return apiFetch(endpoint, { ...options, method: 'DELETE' })
  },
}