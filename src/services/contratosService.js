// Serviço que fala com a API (GET/POST/PUT/DELETE) - logs para debug
import { api } from '@/services/api/api'

export const contratosService = {
  async listar() {
    console.log('[contratosService] GET /contratos')
    try {
      const data = await api.get('/contratos')
      console.log(
        '[contratosService] listar response length:',
        Array.isArray(data) ? data.length : 'non-array',
      )
      return data
    } catch (e) {
      console.warn('[contratosService] erro listar:', e.message)
      return null
    }
  },

  async salvar(contratoPayload) {
    console.log('[contratosService] POST /contratos payload:', contratoPayload)
    try {
      const data = await api.post('/contratos', contratoPayload)
      console.log('[contratosService] salvar response:', data)
      return data
    } catch (e) {
      console.warn('[contratosService] erro salvar:', e.message)
      return null
    }
  },

  async atualizar(id_contrato, payload) {
    console.log('[contratosService] PUT /contratos/' + id_contrato, payload)
    try {
      const data = await api.put(`/contratos/${id_contrato}`, payload)
      console.log('[contratosService] atualizar response:', data)
      return data
    } catch (e) {
      console.warn('[contratosService] erro atualizar:', e.message)
      return null
    }
  },

  async remover(id_contrato) {
    console.log('[contratosService] DELETE /contratos/' + id_contrato)
    try {
      await api.delete(`/contratos/${id_contrato}`)
      console.log('[contratosService] removido id_contrato:', id_contrato)
      return true
    } catch (e) {
      console.warn('[contratosService] erro remover:', e.message)
      return false
    }
  },

  async listarEmpresas() {
    console.log('[contratosService] GET /empresas')
    try {
      const data = await api.get('/empresas')
      return data
    } catch (e) {
      console.warn('[contratosService] erro listarEmpresas:', e.message)
      return null
    }
  },

  async listarPropostas() {
    console.log('[contratosService] GET /propostas')
    try {
      const data = await api.get('/propostas')
      return data
    } catch (e) {
      console.warn('[contratosService] erro listarPropostas:', e.message)
      return null
    }
  },
}
