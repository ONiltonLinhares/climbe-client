// src/services/kanbanService.js
import { api } from '@/services/api/api'

function normalizeListResponse(res) {
  // res can be: array | { data: [...] } | { tarefas: [...] } | { items: [...] } | { result: [...] }
  if (!res) return []
  if (Array.isArray(res)) return res
  if (typeof res === 'object') {
    const candidates = ['data', 'tarefas', 'items', 'result', 'rows']
    for (const k of candidates) {
      if (Array.isArray(res[k])) return res[k]
    }
    // if object looks like a single item, return it inside array
    if (res.id || res.id_tarefa || res.id_contrato) return [res]
  }
  return []
}

export const kanbanService = {
  async getAll() {
    const res = await api.get('/tarefas')
    return normalizeListResponse(res)
  },

  async create(payload) {
    return await api.post('/tarefas', payload)
  },

  async update(id, payload) {
    return await api.put(`/tarefas/${id}`, payload)
  },

  async remove(id) {
    return await api.delete(`/tarefas/${id}`)
  }
}
