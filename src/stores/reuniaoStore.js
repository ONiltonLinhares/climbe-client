import { defineStore } from 'pinia'
import { reuniaoService } from '@/services/reuniaoService'

export const useReuniaoStore = defineStore('reunioes', {
  state: () => ({
    reunioes: []
  }),

  actions: {
    async listarReunioes() {
      const r = await reuniaoService.listar()
      this.reunioes = r || []
    },

    async criarReuniao(payload) {
      const r = await reuniaoService.criar(payload)
      await this.listarReunioes()
      return r
    },

    async atualizarReuniao(id, payload) {
      const r = await reuniaoService.atualizar(id, payload)
      await this.listarReunioes()
      return r
    },

    async deletarReuniao(id) {
      await reuniaoService.remover(id)
      await this.listarReunioes()
    }
  }
})
