import { defineStore } from 'pinia'
import propostaService from '@/services/propostaService'

export const usePropostasStore = defineStore('propostas', {
  state: () => ({
    propostas: [],
    error: null,
  }),

  getters: {
    totalPropostas: (state) => state.propostas.length,
  },

  actions: {
    async fetchPropostas() {
      this.loading = true
      this.error = null

      try {
        const response = await propostaService.getAllPropostas()
        this.propostas = response.data || response
      } catch (e) {
        console.error('Erro ao buscar propostas: ', e)
        this.error = 'não foi possivel buscar as propostas'
      } finally {
        this.loading = false
      }
    },
  },
})
