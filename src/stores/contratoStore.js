// src/stores/contratoStore.js
import { defineStore } from 'pinia'
import { contratosService } from '@/services/contratosService'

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
      this.error = null
      try {
        const data = await contratosService.listar()
        this.contratos = Array.isArray(data)
          ? data.slice().sort((a, b) => (a.id_contrato ?? 0) - (b.id_contrato ?? 0))
          : []
        return this.contratos
      } catch (e) {
        this.error = e
        return null
      } finally {
        this.loading = false
      }
    },

    async criarContrato(payload) {
      this.error = null
      try {
        const saved = await contratosService.salvar(payload)
        if (saved && saved.id_contrato) {
          this.contratos.push(saved)
          this.contratos.sort((a, b) => (a.id_contrato ?? 0) - (b.id_contrato ?? 0))
          return saved
        }
        return null
      } catch (e) {
        this.error = e
        return null
      }
    },

    async atualizarContrato(id_contrato, payload) {
      this.error = null
      try {
        const updated = await contratosService.atualizar(id_contrato, payload)
        if (updated && updated.id_contrato) {
          const idx = this.contratos.findIndex((c) => c.id_contrato === id_contrato)
          if (idx !== -1) this.contratos.splice(idx, 1, updated)
          return updated
        }
        return null
      } catch (e) {
        this.error = e
        return null
      }
    },

    async removerContrato(id_contrato) {
      this.error = null
      try {
        const ok = await contratosService.remover(id_contrato)
        if (ok) {
          this.contratos = this.contratos.filter((c) => c.id_contrato !== id_contrato)
        }
        return ok
      } catch (e) {
        this.error = e
        return false
      }
    },

    async listarEmpresas() {
      this.error = null
      try {
        const data = await contratosService.listarEmpresas()
        this.empresas = Array.isArray(data) ? data : []
        return this.empresas
      } catch (e) {
        this.error = e
        return null
      }
    },

    async listarPropostas() {
      this.error = null
      try {
        const data = await contratosService.listarPropostas()
        this.propostas = Array.isArray(data) ? data : []
        return this.propostas
      } catch (e) {
        this.error = e
        return null
      }
    },
  },
})
