import api from './api'

export const cadastrarUsuario = {
  cadastrarUsuario(dadosUsuario) {

    const formData = new FormData()

    for (const key in dadosUsuario) {
      if (key !== 'documentos') {
        formData.append(key, dadosUsuario[key])
      }
    }

    if (dadosUsuario.documentos && dadosUsuario.documentos.length > 0) {
      dadosUsuario.documentos.forEach((file) => {
        formData.append('documentos[]', file)
      })
    }


    return api.post('/usuarios', formData, {}, true)
  },



}
