import { defineStore } from 'pinia'

import { api } from '@/services/api/api'

// 'cadastroUsuario' é o ID único desta store.
// export const ... torna isso disponível para ser importado nos componentes.
export const useCadastroUsuarioStore = defineStore('cadastroUsuario', {
  // ----------------------------------------------------------------------
  //  STATE (ESTADO)
  // É aqui que ficam as suas variáveis.
  // Tudo que estiver aqui pode ser lido por qualquer lugar do sistema.
  // ----------------------------------------------------------------------
  state: () => ({
    // O objeto principal com os dados do formulário
    userData: {
      ativo: true,
      nome_completo: '',
      cargo_id: '',
      cpf: '',
      email: '',
      contato: '', // antigo telefone
      senha: '',
    },

    // Variável de controle visual: útil para desabilitar o botão enquanto salva
    loading: false,

    // Variável para guardar mensagens de erro caso a API falhe
    error: null,
  }),

  // ----------------------------------------------------------------------
  //  GETTERS
  // São como as "computed properties". Usados para filtrar ou formatar dados do State.
  // Eles não alteram os dados, apenas retornam uma versão modificada.
  // ----------------------------------------------------------------------
  getters: {
    // Exemplo: Retorna "Ativo" ou "Inativo" baseado no boolean
    statusFormatado: (state) => {
      return state.userData.ativo ? 'Usuário Ativo' : 'Usuário Inativo'
    },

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

        return true // Retorna verdadeiro para o componente saber que deu certo
      } catch (err) {
        // 5. Se deu erro, guardamos a mensagem
        console.error('Erro:', err)
        this.error = 'Falha ao cadastrar. Tente novamente.'
        return false
      } finally {
        // 6. Independente de erro ou sucesso, o carregamento acabou
        this.loading = false
      }
    },

    // Ação simples para zerar o formulário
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
