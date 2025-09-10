import { defineStore } from 'pinia'
import router from '@/router'

export const useAuthStore = defineStore('auth', {
  /**
   * State: Onde os dados ficam armazenados.
   * É como a "memória" da sua store.
   */
  state: () => ({
    user: null, // Para guardar as informações do usuário (nome, email, etc.)
    isLoggedIn: false, // Um indicador simples para saber se há um usuário logado
  }),

  /**
   * Getters: "Propriedades Computadas" para a store.
   * São atalhos para ler o estado, muitas vezes com alguma lógica.
   */
  getters: {
    // Um atalho para verificar se o usuário está autenticado
    isAuthenticated: (state) => state.isLoggedIn,
    // Um atalho para obter os dados do usuário atual
    currentUser: (state) => state.user,
  },

  /**
   * Actions: As funções que podem modificar o estado.
   * É aqui que a lógica de login, logout, etc., acontece.
   */
  actions: {
    /**
     * Ação de Login: Recebe os dados do usuário, atualiza o estado
     * e redireciona para a página principal.
     * @param {object} userData - Os dados do usuário (ex: { email: '...' })
     */
    login(userData) {
      // 1. Modifica o estado
      this.user = userData
      this.isLoggedIn = true

      console.log('Estado atualizado no Pinia:', this.user)

      // 2. Redireciona o usuário para a página principal
      router.push('/main')
    },

    /**
     * Ação de Logout: Limpa o estado de autenticação
     * e redireciona para a página de login.
     */
    logout() {
      // 1. Limpa o estado
      this.user = null
      this.isLoggedIn = false

      // 2. Limpa a sessão do Google One Tap para que ele não tente logar automaticamente de novo
      if (window.google) {
        window.google.accounts.id.disableAutoSelect()
      }

      // 3. Redireciona o usuário de volta para a tela de login
      router.push('/')
    },
  },

  /**
   * Persistência: Habilita o plugin pinia-plugin-persistedstate
   * para que o estado de login não se perca quando o usuário recarregar a página.
   */
  persist: true,
})
