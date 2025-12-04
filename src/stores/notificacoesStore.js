import { defineStore } from 'pinia'
import { io } from 'socket.io-client'
import { useAuthStore } from '@/stores/auth/auth'
import { api } from '@/services/api/api'
import { jwtDecode } from 'jwt-decode'

export const useNotificationStore = defineStore('notification', {
  state: () => ({
    notifications: [],
    closedNotifications: [],
    socket: null,
    connected: false,
  }),

  getters: {
    unreadCount: (state) => state.notifications.filter((n) => !n.lida).length,

    sortedNotifications: (state) =>
      [...state.notifications].sort((a, b) => new Date(b.criado_em) - new Date(a.criado_em)),
  },

  actions: {
    getUserId() {
      const authStore = useAuthStore()

      if (authStore.user?.id || authStore.user?.id_usuario) {
        return authStore.user.id || authStore.user.id_usuario
      }

      if (authStore.token) {
        try {
          const decoded = jwtDecode(authStore.token)
          return decoded.id || decoded.id_usuario || decoded.sub
        } catch (error) {
          console.error('Token inválido ao tentar extrair ID na notificação:', error)
          return null
        }
      }

      return null
    },

    connectSocket() {
      const authStore = useAuthStore()
      this.loadClosedNotifications()
      if (this.socket) return

      const SOCKET_URL = 'https://climbe-backend-1.onrender.com'

      this.socket = io(SOCKET_URL, {
        transports: ['websocket'],
        auth: {
          token: authStore.token,
        },
      })

      this.socket.on('connect', () => {
        this.connected = true
        console.log('Socket conectado!')

        const userId = this.getUserId()

        if (userId) {
          this.socket.emit('join', { userId })
        }
      })

      this.socket.on('notificacao', (newNotification) => {
        if (!newNotification) return

        const newId = newNotification.id_notificacao || newNotification.id

        if (newId && this.closedNotifications.includes(newId)) return

        const exists = this.notifications.some((n) => n.id_notificacao === newId || n.id === newId)

        if (!exists) {
          this.notifications.unshift(newNotification)
        }
      })

      this.socket.on('notificacao-lida', ({ id_notificacao }) => {
        const n = this.notifications.find((n) => n.id_notificacao === id_notificacao)
        if (n) n.lida = true
      })

      this.socket.on('disconnect', () => {
        this.connected = false
      })
    },

    async fetchNotifications() {
      const userId = this.getUserId()

      if (!userId) {
        console.warn('Abortando busca de notificações: ID do usuário não encontrado.')
        return
      }

      try {
        this.loadClosedNotifications()

        const data = await api.get(`/notificacoes/minhas?usuarioId=${userId}`)
        const list = Array.isArray(data) ? data : []

        const closedSet = new Set(this.closedNotifications)
        this.notifications = list.filter((n) => {
          const id = n.id_notificacao || n.id
          return !id || !closedSet.has(id)
        })
      } catch (error) {
        console.error('Erro ao buscar notificações', error)
      }
    },

    async markAsRead(id) {
      const notification = this.notifications.find((n) => n.id_notificacao === id)

      if (notification && !notification.lida) {
        notification.lida = true
        try {
          await api.put(`/notificacoes/${id}/lida`)
        } catch (error) {
          console.error('Erro ao marcar como lida', error)
        }
      }
    },

    deleteNotificationLocal(id) {
      if (id && !this.closedNotifications.includes(id)) {
        this.closedNotifications.push(id)
        this.saveClosedNotifications()
      }

      this.notifications = this.notifications.filter((n) => n.id_notificacao !== id && n.id !== id)
    },

    clearAllNotificationsLocal() {
      const idsToClose = this.notifications
        .map((n) => n.id_notificacao || n.id)
        .filter(Boolean)
        .filter((id) => !this.closedNotifications.includes(id))

      if (idsToClose.length) {
        this.closedNotifications.push(...idsToClose)
        this.closedNotifications = Array.from(new Set(this.closedNotifications))
        this.saveClosedNotifications()
      }

      this.notifications = []
    },

    _getClosedStorageKey() {
      const userId = this.getUserId() || 'anon'
      return `climbe_closed_notifications_${userId}`
    },

    loadClosedNotifications() {
      try {
        const key = this._getClosedStorageKey()
        const raw = localStorage.getItem(key)
        if (!raw) {
          this.closedNotifications = []
          return
        }
        const parsed = JSON.parse(raw)
        this.closedNotifications = Array.isArray(parsed) ? parsed : []
      } catch (error) {
        console.error('Erro ao carregar closedNotifications', error)
        this.closedNotifications = []
      }
    },

    saveClosedNotifications() {
      try {
        const key = this._getClosedStorageKey()
        localStorage.setItem(key, JSON.stringify(this.closedNotifications))
      } catch (error) {
        console.error('Erro ao salvar closedNotifications', error)
      }
    },
  },
})
