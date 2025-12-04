import { defineStore } from 'pinia'
import { api } from '@/services/api/api'
import router from '@/router'
import { jwtDecode } from 'jwt-decode'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: null,
    returnUrl: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    decodeUser() {
      if (this.token) {
        try {
          const decoded = jwtDecode(this.token)
          this.user = decoded
          console.log('Usuário decodificado:', this.user)
        } catch (error) {
          console.error('Erro ao decodificar token:', error)
          this.logout()
        }
      }
    },

    async login(credentials) {
      try {
        const responseData = await api.post('/auth/login', credentials)

        const token = responseData.token || responseData

        this.token = token
        localStorage.setItem('token', token)

        this.decodeUser()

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

        this.decodeUser()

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
      this.user = null
      localStorage.removeItem('token')
      router.push('/')
    },

    checkAuth() {
      if (!this.token && localStorage.getItem('token')) {
        this.token = localStorage.getItem('token')
      }
      if (this.token && !this.user) {
        this.decodeUser()
      }
    },
  },
})
