// serviço responsável por falar com a API (stubs; implementar fetch/axios quando houver backend)
import { api } from '@/services/api/api' // mantenha se existir; caso contrário, remova esta linha

const reuniaoService = {
  async listar() {
    // quando a API estiver disponível, retorne await api.get('/reunioes')
    return null
  },

  async criar(payload) {
    // quando a API estiver disponível, retorne await api.post('/reunioes', payload)
    return null
  },

  async atualizar(id, payload) {
    // quando a API estiver disponível, retorne await api.put(`/reunioes/${id}`, payload)
    return null
  },

  async remover(id) {
    // quando a API estiver disponível, retorne await api.delete(`/reunioes/${id}`)
    return null
  },
}

export default reuniaoService
