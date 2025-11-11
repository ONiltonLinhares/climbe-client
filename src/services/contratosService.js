import { api } from './api/api'

export const contratosService = {
  async listar() {
    try {
      const data = await api.get('/contratos')
      return data
    } catch (e) {
      console.warn('API indisponível, usando mock.')
      return null
    }
  },

  async salvar(contrato) {
    try {
      const data = await api.post('/contratos', contrato)
      return data
    } catch (e) {
      console.warn('Não foi possível salvar na API, salvando localmente.')
      return null
    }
  },
}
