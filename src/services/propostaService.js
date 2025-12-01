import { api } from './api/api'

export default {
  getAllPropostas() {
    return api.get('/propostas')
  },

  criarProposta(dados) {
    return api.post('/propostas', dados)
  },
}
