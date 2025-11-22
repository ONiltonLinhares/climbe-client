// src/services/reuniaoService.js
import { api } from '@/services/api/api'

export const reuniaoService = {
  async listar() {
    try {
      const res = await api.get('/reunioes')
      // assumindo que a camada api retorna diretamente data (como no seu padrão)
      return res
    } catch (e) {
      console.warn('[reuniaoService] erro listar:', e.message)
      return null
    }
  },

  async criar(payload) {
    try {
      const res = await api.post('/reunioes', payload)
      return res
    } catch (e) {
      console.warn('[reuniaoService] erro criar:', e.message)
      return null
    }
  },

  async atualizar(id, payload) {
    try {
      const res = await api.put(`/reunioes/${id}`, payload)
      return res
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
