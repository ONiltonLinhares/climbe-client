import { defineStore } from 'pinia'
import { api } from '@/services/api'
import router from '@/router'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    returnUrl: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    async login(credentials) {
      try {
        const responseData = await api.post('/auth/login', credentials)
        const token = responseData
        this.token = token
        localStorage.setItem('token', token)
        router.push(this.returnUrl || '/main')
      } catch (error) {
        console.error('Falha no login:', error)
        throw error
      }
    },

    async loginComGoogle(tokenGoogle) {
      try {
        const requestBody = {
          token: tokenGoogle,
          email: tokenGoogle,
          
        }
        const responseData = await api.post('/auth/login', requestBody)
        const token = responseData
        this.token = token
        localStorage.setItem('token', token)
        router.push(this.returnUrl || '/main')
      } catch (error) {
        console.log(error)
        throw error
      }
    },

    async register(credentials) {
      try {
        await api.post('/auth/register', credentials)
      } catch (error) {
        console.log('Erro: ', error)
        throw error
      }
    },

    logout() {
      this.token = null
      localStorage.removeItem('token')
      router.push('/')
    },

    checkAuth() {
      if (!this.token && localStorage.getItem('token')) {
        this.token = localStorage.getItem('token')
      }
    },
  },
})
