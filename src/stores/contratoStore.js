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
        console.log('[contratoStore] GET /contratos')
        const data = await api.get('/contratos')
        this.contratos = Array.isArray(data)
          ? data.slice().sort((a, b) => (a.id_contrato ?? 0) - (b.id_contrato ?? 0))
          : []
        console.log('[contratoStore] contratos carregados:', this.contratos.length)
        return this.contratos
      } catch (e) {
        console.warn('[contratoStore] erro listarContratos:', e.message)
        this.error = e
        return null
      } finally {
        this.loading = false
      }
    },

    async criarContrato(payload) {
      try {
        console.log('[contratoStore] POST /contratos payload:', payload)
        const saved = await api.post('/contratos', payload)
        if (saved && saved.id_contrato) {
          this.contratos.push(saved)
          this.contratos.sort((a, b) => (a.id_contrato ?? 0) - (b.id_contrato ?? 0))
          console.log('[contratoStore] contrato criado id_contrato:', saved.id_contrato)
          return saved
        } else {
          console.warn('[contratoStore] resposta sem id_contrato, retornando null')
          return null
        }
      } catch (e) {
        console.warn('[contratoStore] erro criarContrato:', e.message)
        this.error = e
        return null
      }
    },

    async atualizarContrato(id_contrato, payload) {
      try {
        console.log('[contratoStore] PUT /contratos/' + id_contrato, payload)
        const updated = await api.put(`/contratos/${id_contrato}`, payload)
        if (updated && updated.id_contrato) {
          const idx = this.contratos.findIndex((c) => c.id_contrato === id_contrato)
          if (idx !== -1) this.contratos.splice(idx, 1, updated)
          console.log('[contratoStore] contrato atualizado id_contrato:', id_contrato)
          return updated
        } else {
          console.warn('[contratoStore] PUT retornou sem id_contrato')
          return null
        }
      } catch (e) {
        console.warn('[contratoStore] erro atualizarContrato:', e.message)
        this.error = e
        return null
      }
    },

    async removerContrato(id_contrato) {
      try {
        console.log('[contratoStore] DELETE /contratos/' + id_contrato)
        await api.delete(`/contratos/${id_contrato}`)
        this.contratos = this.contratos.filter((c) => c.id_contrato !== id_contrato)
        console.log('[contratoStore] contrato removido:', id_contrato)
        return true
      } catch (e) {
        console.warn('[contratoStore] erro removerContrato:', e.message)
        this.error = e
        return false
      }
    },

    async listarEmpresas() {
      try {
        console.log('[contratoStore] GET /empresas')
        const data = await api.get('/empresas')
        this.empresas = Array.isArray(data) ? data : []
        return this.empresas
      } catch (e) {
        console.warn('[contratoStore] erro listarEmpresas:', e.message)
        this.error = e
        return null
      }
    },

    async listarPropostas() {
      try {
        console.log('[contratoStore] GET /propostas')
        const data = await api.get('/propostas')
        this.propostas = Array.isArray(data) ? data : []
        return this.propostas
      } catch (e) {
        console.warn('[contratoStore] erro listarPropostas:', e.message)
        this.error = e
        return null
      }
    },
  },
})
