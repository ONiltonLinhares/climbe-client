// src/stores/kanbanStore.js
import { defineStore } from 'pinia'
import { kanbanService } from '@/services/kanbanService'

export const useKanbanStore = defineStore('kanban', {
  state: () => ({
    tarefas: [],
    loading: false,
    lastLoadInfo: null, // useful for debugging
  }),

  getters: {
    porStatus: (state) => (status) =>
      state.tarefas.filter((t) => (t.tipo || 'atividade') === 'atividade' && t.status === status),
  },

  actions: {
    async carregar() {
      this.loading = true
      try {
        const data = await kanbanService.getAll()
        console.log('[kanbanStore] raw getAll response normalized ->', data)

        // keep only tipo === 'atividade' if present, otherwise accept everything
        const onlyAtividades = Array.isArray(data)
          ? data.filter((t) => (t.tipo ? String(t.tipo).toLowerCase() === 'atividade' : true))
          : []

        this.tarefas = onlyAtividades
        this.lastLoadInfo = { timestamp: new Date().toISOString(), count: this.tarefas.length }
        console.log('[kanbanStore] loaded tarefas count=', this.tarefas.length, this.lastLoadInfo)
        return true
      } catch (err) {
        console.error('kanbanStore.carregar', err)
        this.lastLoadInfo = { error: err && err.message ? err.message : String(err) }
        return false
      } finally {
        this.loading = false
      }
    },

    async criar(payload) {
      try {
        payload.tipo = 'atividade'
        const created = await kanbanService.create(payload)
        console.log('[kanbanStore.criar] created ->', created)
        // garante consistencia: recarrega
        await this.carregar()
        return created
      } catch (err) {
        console.error('kanbanStore.criar', err)
        throw err
      }
    },

    async atualizar(id, payload) {
      try {
        const updated = await kanbanService.update(id, payload)
        console.log('[kanbanStore.atualizar] response ->', updated)

        if (
          updated &&
          typeof updated === 'object' &&
          (updated.id || updated.id_tarefa || updated.id_contrato)
        ) {
          const idx = this.tarefas.findIndex((t) => t.id === id || t.id_tarefa === id)
          if (idx !== -1) this.tarefas[idx] = { ...this.tarefas[idx], ...updated }
          return updated
        } else {
          // fallback: recarrega
          await this.carregar()
          return null
        }
      } catch (err) {
        console.error('kanbanStore.atualizar', err)
        throw err
      }
    },

    async excluir(id) {
      try {
        const resp = await kanbanService.remove(id)
        console.log('[kanbanStore.excluir] response ->', resp)
        this.tarefas = this.tarefas.filter(
          (t) => t.id !== id && t.id_tarefa !== id && t.id_contrato !== id,
        )
      } catch (err) {
        console.error('kanbanStore.excluir', err)
        throw err
      }
    },

    async mudarStatus(id, toStatus) {
      try {
        const tarefa = this.tarefas.find((t) => t.id === id || t.id_tarefa === id)

        if (!tarefa) throw new Error('Tarefa não encontrada localmente.')

        const idCorreto = tarefa.id ?? tarefa.id_tarefa

        const payload = {
          titulo: tarefa.titulo,
          descricao: tarefa.descricao,
          tipo: tarefa.tipo,
          responsavel_id: tarefa.responsavel_id,
          status: toStatus,
        }

        console.log('[kanbanStore.mudarStatus] payload ->', payload)

        const updated = await kanbanService.update(idCorreto, payload)

        console.log('[kanbanStore.mudarStatus] response ->', updated)

        const idx = this.tarefas.findIndex((t) => t.id === idCorreto || t.id_tarefa === idCorreto)
        if (idx !== -1) {
          this.tarefas[idx] = {
            ...this.tarefas[idx],
            ...updated,
          }
        }

        return updated
      } catch (err) {
        console.error('kanbanStore.mudarStatus Error:', err)
        throw err
      }
    },
  },
})
