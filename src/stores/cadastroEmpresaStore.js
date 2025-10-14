import { defineStore } from 'pinia'
import { cadastrarEmpresa } from '@/services/cadastroEmpresaService'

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
        const response = await cadastrarEmpresa.cadastrarEmpresa(dadosEmpresa)
        this.submittedData = response
        return response
      } catch (error) {
        this.submissionError = error.message || 'Ocorreu um erro desconhecido.'
        console.error('Falha ao cadastrar empresa:', error)
        throw error
      } finally {
        this.isSubmitting = false
      }
    },
  },
})
