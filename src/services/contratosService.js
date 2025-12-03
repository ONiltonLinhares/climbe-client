import { api } from '@/services/api/api'

export const contratosService = {
  async listar() {
    console.log('[contratosService] GET /contratos')
    try {
      const data = await api.get('/contratos')
      console.log(
        '[contratosService] listar response length:',
        Array.isArray(data) ? data.length : 'non-array',
      )
      return data
    } catch (e) {
      console.warn('[contratosService] erro listar:', e.message)
      return null
    }
  },

  async salvar(contratoPayload) {
    console.log('[contratosService] POST /contratos payload:', contratoPayload)
    try {
      const data = await api.post('/contratos', contratoPayload)
      console.log('[contratosService] salvar response:', data)
      return data
    } catch (e) {
      console.warn('[contratosService] erro salvar:', e.message)
      return null
    }
  },

  async atualizar(id_contrato, payload) {
    console.log('[contratosService] PUT /contratos/' + id_contrato, payload)
    try {
      const data = await api.put(`/contratos/${id_contrato}`, payload)
      console.log('[contratosService] atualizar response:', data)
      return data
    } catch (e) {
      console.warn('[contratosService] erro atualizar:', e.message)
      return null
    }
  },

  async remover(id_contrato) {
    console.log('[contratosService] DELETE /contratos/' + id_contrato)
    try {
      await api.delete(`/contratos/${id_contrato}`)
      console.log('[contratosService] removido id_contrato:', id_contrato)
      return true
    } catch (e) {
      console.warn('[contratosService] erro remover:', e.message)
      return false
    }
  },

  async listarEmpresas() {
    console.log('[contratosService] GET /empresas')
    try {
      return await api.get('/empresas')
    } catch (e) {
      console.warn('[contratosService] erro listarEmpresas:', e.message)
      return null
    }
  },

  async listarPropostas() {
    console.log('[contratosService] GET /propostas')
    try {
      return await api.get('/propostas')
    } catch (e) {
      console.warn('[contratosService] erro listarPropostas:', e.message)
      return null
    }
  },

  async uploadDocumento(file, meta = {}) {
    console.log('[contratosService] POST /documentos/upload meta:', meta)
    try {
      const formData = new FormData()
      formData.append('arquivo', file)
      if (meta.nome) formData.append('nome', String(meta.nome))
      if (meta.tipo) formData.append('tipo', String(meta.tipo))
      if (meta.empresa_id) formData.append('empresaId', String(meta.empresa_id))
      if (meta.contrato_id) formData.append('contratoId', String(meta.contrato_id))
      if (meta.tarefa_id) formData.append('tarefaId', String(meta.tarefa_id))

      const config = { headers: { 'Content-Type': 'multipart/form-data' } }
      const data = await api.post('/documentos/upload', formData)
      console.log('[contratosService] uploadDocumento response:', data)
      return data
    } catch (e) {
      console.warn('[contratosService] erro uploadDocumento:', e.message)
      return null
    }
  },

  async downloadDocumentoBlob(id_documento) {
    if (!id_documento) return null
    console.log('[contratosService] GET /documentos/download/' + id_documento)
    try {
      const response = await api.get(`/documentos/download/${id_documento}`, {
        responseType: 'blob',
      })

      let blob = null
      let filename = `documento-${id_documento}`
      let contentType = ''

      if (response && typeof response.blob === 'function') {
        blob = await response.blob()
      }

      if (response && response.headers) {
        contentType = response.headers.get('content-type') || ''
        const cd = response.headers.get('content-disposition')
        if (cd) {
          let match = cd.match(/filename\*=([^;]+)/i)
          if (match && match[1]) {
            let filenameEncoded = match[1].trim()
            filename = decodeURIComponent(filenameEncoded.replace(/^UTF-8''/i, ''))
          } else {
            match = cd.match(/filename\*?=(?:UTF-8'')?["']?([^;"']+)["']?/i)
            if (match && match[1]) {
              filename = match[1]
            }
          }
        }
      }

      if (!blob) {
        console.warn('[contratosService] downloadDocumentoBlob: não recebeu blob correto')
        return null
      }

      return { blob, filename, contentType }
    } catch (e) {
      console.warn('[contratosService] erro downloadDocumentoBlob:', e.message)
      return null
    }
  },

  async getDocumento(id_documento) {
    if (!id_documento) return null
    console.log('[contratosService] GET /documentos/' + id_documento)
    try {
      const data = await api.get(`/documentos/${id_documento}`)
      console.log('[contratosService] getDocumento response:', data)
      return data
    } catch (e) {
      console.warn('[contratosService] erro getDocumento:', e.message)
      return null
    }
  },

  async atualizarDocumento(id_documento, payload) {
    if (!id_documento) return null
    console.log('[contratosService] PUT /documentos/' + id_documento, payload)
    try {
      const data = await api.put(`/documentos/${id_documento}`, payload)
      console.log('[contratosService] atualizarDocumento response:', data)
      return data
    } catch (e) {
      console.warn('[contratosService] erro atualizarDocumento:', e.message)
      return null
    }
  },

  async removerDocumento(id_documento) {
    if (!id_documento) return false
    console.log('[contratosService] DELETE /documentos/' + id_documento)
    try {
      await api.delete(`/documentos/${id_documento}`)
      console.log('[contratosService] documento removido:', id_documento)
      return true
    } catch (e) {
      console.warn('[contratosService] erro removerDocumento:', e.message)
      return false
    }
  },
}
