import { api } from '@/services/api/api'

export const reuniaoService = {
  async listar() {
    try {
      return await api.get('/reunioes')
    } catch (e) {
      console.warn('[reuniaoService] erro listar:', e.message)
      return []
    }
  },

  async criar(payload) {
    try {
      return await api.post('/reunioes', payload)
    } catch (e) {
      console.warn('[reuniaoService] erro criar:', e.message)
      return null
    }
  },

  async atualizar(id, payload) {
    try {
      return await api.put(`/reunioes/${id}`, payload)
    } catch (e) {
      console.warn('[reuniaoService] erro atualizar:', e.message)
      return null
    }
  },

  async remover(id) {
    try {
      await api.delete(`/reunioes/${id}`)
      return true
    } catch (e) {
      console.warn('[reuniaoService] erro remover:', e.message)
      return false
    }
  }
}
