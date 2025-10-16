import { api } from './api/api'

export const cadastrarEmpresa = {
  cadastrarEmpresa(dadosEmpresa) {
    const formData = new FormData()

    for (const key in dadosEmpresa) {
      if (key !== 'documentos') {
        formData.append(key, dadosEmpresa[key])
      }
    }

    if (dadosEmpresa.documentos && dadosEmpresa.documentos.length > 0) {
      dadosEmpresa.documentos.forEach((file) => {
        formData.append('documentos[]', file)
      })
    }

    return api.post('/empresas', formData, {}, true)
  },
}
