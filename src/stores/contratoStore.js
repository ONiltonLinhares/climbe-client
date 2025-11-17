import { defineStore } from 'pinia'
import { api } from '@/services/api/api'

export const useContratoStore = defineStore('contrato', {
  state: () => ({
    contratos: [],
    empresas: [],
    propostas: [],
    loading: false,
    error: null,
  }),
  actions: {
    async listarContratos() {
      this.loading = true
      try {
        console.log('[contratoStore] GET /contratos - iniciando')
        const data = await api.get('/contratos')
        console.log('[contratoStore] GET /contratos - resposta:', data)
        if (Array.isArray(data)) {
          this.contratos = data.sort((a, b) => {
            const ida = Number(a.id_contrato ?? a.id ?? 0)
            const idb = Number(b.id_contrato ?? b.id ?? 0)
            return ida - idb
          })
        } else {
          this.contratos = []
        }
        this.error = null
        return this.contratos
      } catch (e) {
        console.warn('[contratoStore] listarContratos erro, usando mock (comentado).', e)
        this.error = e
        // Mock
        /*
        this.contratos = [
          { id_contrato: 1, empresa: { nome_fantasia: 'Climbe Soluções' }, proposta: { titulo: 'Proposta A' }, data_assinatura: '2025-11-15T18:28:17.432Z', status: 'ativo' },
          { id_contrato: 2, empresa: { nome_fantasia: 'Empresa X' }, proposta: { titulo: 'Proposta B' }, data_assinatura: '2024-10-01T12:00:00.000Z', status: 'suspenso' },
        ]
        */
        this.loading = false
        return null
      } finally {
        this.loading = false
      }
    },

    async listarEmpresas() {
      try {
        console.log('[contratoStore] GET /empresas - iniciando')
        const data = await api.get('/empresas')
        console.log('[contratoStore] GET /empresas - resposta:', data)
        this.empresas = Array.isArray(data) ? data : []
        return this.empresas
      } catch (e) {
        console.warn('[contratoStore] listarEmpresas falhou, mock comentado.', e)
        /*
        this.empresas = [
          { id: 1, nome_fantasia: 'Climbe Soluções' },
          { id: 2, nome_fantasia: 'Empresa X' }
        ]
        */
        return null
      }
    },

    async listarPropostas() {
      try {
        console.log('[contratoStore] GET /propostas - iniciando')
        const data = await api.get('/propostas')
        console.log('[contratoStore] GET /propostas - resposta:', data)
        this.propostas = Array.isArray(data) ? data : []
        return this.propostas
      } catch (e) {
        console.warn('[contratoStore] listarPropostas falhou, mock comentado.', e)
        /*
        this.propostas = [
          { id: 1, titulo: 'Proposta A', empresa_id: 1 },
          { id: 2, titulo: 'Proposta B', empresa_id: 2 }
        ]
        */
        return null
      }
    },

    async criarContrato(payload) {
      try {
        console.log('[contratoStore] POST /contratos payload:', payload)
        const saved = await api.post('/contratos', payload)
        console.log('[contratoStore] POST /contratos resposta:', saved)
        this.contratos.push(saved)
        this.contratos.sort((a, b) => (Number(a.id_contrato ?? a.id) - Number(b.id_contrato ?? b.id)))
        return saved
      } catch (e) {
        console.warn('[contratoStore] criarContrato falhou (fallback local).', e)
        return null
      }
    },

    async atualizarContrato(id, payload) {
      try {
        console.log(`[contratoStore] PUT /contratos/${id} payload:`, payload)
        const updated = await api.put(`/contratos/${id}`, payload)
        console.log('[contratoStore] PUT resposta:', updated)
        const idx = this.contratos.findIndex(c => Number(c.id_contrato ?? c.id) === Number(id))
        if (idx !== -1) this.contratos.splice(idx, 1, updated)
        return updated
      } catch (e) {
        console.warn('[contratoStore] atualizarContrato falhou.', e)
        return null
      }
    },

    async removerContrato(id) {
      try {
        console.log(`[contratoStore] DELETE /contratos/${id}`)
        await api.delete(`/contratos/${id}`)
        this.contratos = this.contratos.filter(c => Number(c.id_contrato ?? c.id) !== Number(id))
        return true
      } catch (e) {
        console.warn('[contratoStore] removerContrato falhou.', e)
        return false
      }
    }
  }
})
