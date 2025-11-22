import { defineStore } from "pinia";

export const useReuniaoStore = defineStore("reuniaoStore", {
  state: () => ({
    reunioes: [
      // MOCK INICIAL PARA TESTE
      {
        id: 1,
        data: "2025-01-10",
        pauta: "Revisão do projeto",
        tipo: "Online",
        status: "pendente",
        descricao: "Primeira reunião de alinhamento."
      }
    ],
    carregando: false,
  }),

  actions: {
    async fetchReunioes() {
      // Como a API não existe ainda, mantemos os dados locais
      return;
    },

    async adicionarReuniao(novaReuniao) {
      novaReuniao.id = Date.now(); // Gera ID local
      this.reunioes.push(novaReuniao);
    },

    async atualizarReuniao(id, dadosAtualizados) {
      const index = this.reunioes.findIndex(r => r.id === id);
      if (index !== -1) {
        this.reunioes[index] = { ...this.reunioes[index], ...dadosAtualizados };
      }
    }
  }
});
