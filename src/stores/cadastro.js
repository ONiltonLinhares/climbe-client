import { defineStore } from 'pinia'
import { api } from '@/services/api'

export const useCadastroStore = defineStore('cadastro', {
  state: () => ({
    isSubmitting: false,
    submissionError: null,
    submittedData: null,
  }),

  getters: {
    isIdle: (state) => !state.isSubmitting,
  },

  actions: {
    async cadastrarEmpresa(dadosEmpresa) {
      this.isSubmitting = true
      this.submissionError = null
      this.submittedData = null

      try {
        const response = await api.post('/empresas', dadosEmpresa)
        this.submittedData = response.data
        return response.data
      } catch (error) {
        console.log(error)
        this.submissionError = error.response?.data?.message || 'Ocorreu um erro desconhecido.'
        console.error('Falha ao cadastrar empresa:', error)
        throw error
      } finally {
        this.isSubmitting = false
      }
    },
  },
})
