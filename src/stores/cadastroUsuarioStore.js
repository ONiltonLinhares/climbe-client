import { defineStore } from 'pinia'

import { api } from '@/services/api/api'

export const useCadastroUsuarioStore = defineStore('cadastroUsuario', {
  //  STATE
  // É aqui que ficam as suas variáveis.
  state: () => ({
    // O objeto principal com os dados do formulário
    userData: {
      nome_completo: '',
      cargo_id: '',
      cpf: '',
      email: '',
      contato: '',
      senha: '',
    },

    // Variável de controle visual: útil para desabilitar o botão enquanto salva
    loading: false,

    // Variável para guardar mensagens de erro caso a API falhe
    error: null,
  }),

  //  GETTERS
  // Eles não alteram os dados, apenas retornam uma versão modificada.
  getters: {
    // Exemplo: Verifica se tem nome preenchido (útil para validações simples)
    temNome: (state) => {
      return state.userData.nome_completo.length > 0
    },
  },

  // ----------------------------------------------------------------------
  // ACTIONS
  // É aqui que ficam as funções. Pense nisso como os "methods:" do componente.
  // Aqui você faz a lógica pesada, chama APIs e altera o State.
  // ----------------------------------------------------------------------
  actions: {
    // Função assíncrona para enviar os dados para o servidor
    async cadastrarUsuario(credentials) {
      // 1. Começa o carregamento e limpa erros antigos
      this.loading = true
      this.error = null

      try {
        // 2. Faz a chamada POST para a sua API
        const response = await api.post('/usuarios', credentials)

        console.log('Sucesso:', response.data)

        // Se deu certo, o formulario é limapado.
        this.resetForm()

        return true
      } catch (err) {
        console.error('Erro:', err)
        this.error = 'Falha ao cadastrar. Tente novamente.'
        return false
      } finally {
        this.loading = false
      }
    },

    // Ação para zerar o formulário
    resetForm() {
      this.userData = {
        ativo: true,
        nome_completo: '',
        cargo_id: '',
        cpf: '',
        email: '',
        contato: '',
        senha: '',
      }
      this.error = null
    },
  },
})
