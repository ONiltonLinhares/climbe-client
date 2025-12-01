import { api } from './api/api'

export const cadastrarEmpresa = {
  // PASSO 1: Cria APENAS a empresa
  criarRegistroEmpresa(payload) {
    return api.post('/empresas', payload)
  },

  // PASSO 2: Cria o representante vinculado à empresa
  cadastrarRepresentante(payload) {
    // Estou assumindo que o endpoint é '/representantes' baseado no padrão REST.
    // Se for diferente (ex: '/usuarios'), você altera aqui.
    return api.post('/representantes', payload)
  },

  // PASSO 3: Upload de documentos
  uploadDocumento(file, categoria, empresaId) {
    const formData = new FormData()
    formData.append('arquivo', file)
    formData.append('nome', file.name)
    formData.append('empresaId', empresaId)
    formData.append('categoria', categoria)

    return api.post('/documentos/upload', formData)
  }
}