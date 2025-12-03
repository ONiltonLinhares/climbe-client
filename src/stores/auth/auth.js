import { defineStore } from 'pinia'
import { api } from '@/services/api/api'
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
        const responseData = await api.post('/auth/login', {
          googleToken: tokenGoogle,
        })

        const token = responseData.token || responseData

        this.token = token
        localStorage.setItem('token', token)
        if (this.decodeUserFromToken) {
          this.decodeUserFromToken(token)
        }
        router.push(this.returnUrl || '/main')
      } catch (error) {
        console.error('Erro no login Google:', error)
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
