import { defineStore } from 'pinia'
import { api } from '@/services/api'
import router from '@/router'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
    returnUrl: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    getUser: (state) => state.user,
  },

  actions: {
    async login(credentials) {
      try {
        const responseData = await api.post('/api/auth/login', credentials)

        const { user, token } = responseData

        this.user = user
        this.token = token
        localStorage.setItem('user', JSON.stringify(user))
        localStorage.setItem('token', token)
        router.push(this.returnUrl || '/main')
      } catch (error) {
        console.error('Falha no login:', error)
        throw error
      }
    },

    async register(credentials) {
      try {
        await api.post('/api/auth/registro', credentials)
      } catch (error){
        console.log("Erro: ", error)
        throw error
      }
    },

    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('user')
      localStorage.removeItem('token')
      router.push('/')
    },

    checkAuth() {
      if (!this.token && localStorage.getItem('token')) {
        this.token = localStorage.getItem('token')
        this.user = JSON.parse(localStorage.getItem('user'))
      }
    },
  },
})
