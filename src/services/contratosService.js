import { api } from '../services'

export const contratosService = {
  async listar() {
    console.log('[contratosService] solicitando GET /contratos')
    try {
      const data = await api.get('/contratos')
      console.log('[contratosService] resposta listar:', data)
      return data
    } catch (e) {
      console.warn('[contratosService] API indisponível ou erro listar:', e.message, e.body || '')
      // MOCK EXEMPLO (comentado): caso queira usar mock local, descomente
      /*
      const mock = [
        { id_contrato: 1, empresa: { nome_fantasia: 'Climbe Soluções Digitais' }, proposta: { titulo: 'Proposta de Serviços Contábeis' }, data_assinatura: '2025-11-16T17:57:21.000Z', status: 'rascunho' },
        { id_contrato: 2, empresa: { nome_fantasia: 'HYBE' }, proposta: { titulo: 'Proposta de Serviços Contábeis' }, data_assinatura: '2025-11-15T10:03:00.000Z', status: 'ativo' },
      ]
      return mock
      */
      return null
    }
  },

  async salvar(contratoPayload) {
    console.log('[contratosService] POST /contratos payload (antes de enviar):', contratoPayload)
    try {
      const data = await api.post('/contratos', contratoPayload)
      console.log('[contratosService] resposta salvar:', data)
      return data
    } catch (e) {
      console.warn('[contratosService] Não foi possível salvar na API. Erro:', e.message, e.body || '')
      return null
    }
  },

  async remover(id) {
    console.log('[contratosService] DELETE /contratos/' + id)
    try {
      await api.delete(`/contratos/${id}`)
      console.log('[contratosService] removido:', id)
      return true
    } catch (e) {
      console.warn('[contratosService] Erro ao remover contrato:', e.message)
      return false
    }
  },

  async listarEmpresas() {
    console.log('[contratosService] GET /empresas')
    try {
      const data = await api.get('/empresas')
      return data
    } catch (e) {
      console.warn('[contratosService] Erro listar empresas:', e.message)
      return null
    }
  },

  async listarPropostas() {
    console.log('[contratosService] GET /propostas')
    try {
      const data = await api.get('/propostas')
      return data
    } catch (e) {
      console.warn('[contratosService] Erro listar propostas:', e.message)
      return null
    }
  },

}
