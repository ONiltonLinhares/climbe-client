// /services/contratosService.js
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

  // -------------------------
  // DOCUMENTOS (upload / download / CRUD)
  // -------------------------

  /**
   * Upload de arquivo físico.
   * @param {File} file - objeto File do input
   * @param {Object} meta - { nome, tipo, empresa_id, contrato_id?, tarefa_id? }
   * @returns {Object|null} documento salvo (inclui id_documento)
   */
  async uploadDocumento(file, meta = {}) {
    console.log('[contratosService] POST /documentos/upload meta:', meta)
    try {
      const formData = new FormData()

      // campo correto esperado pelo backend
      formData.append('arquivo', file)

      if (meta.nome) formData.append('nome', meta.nome)
      if (meta.tipo) formData.append('tipo', meta.tipo)

      // Nomes CERTOS para Sequelize / backend
      if (meta.empresa_id) formData.append('empresa_id', String(meta.empresa_id))
      if (meta.contrato_id) formData.append('contrato_id', String(meta.contrato_id))
      if (meta.tarefa_id) formData.append('tarefa_id', String(meta.tarefa_id))

      // NUNCA DEFINA Content-Type AQUI!
      // o api.js já detecta FormData automaticamente

      const data = await api.post('/documentos/upload', formData)

      console.log('[contratosService] uploadDocumento response:', data)
      return data
    } catch (e) {
      console.warn('[contratosService] erro uploadDocumento:', e.message)
      return null
    }
  },
  /**
   * Baixa o blob do documento pelo id_documento.
   * Retorna { blob, filename, contentType } ou null em erro.
   */
  async downloadDocumentoBlob(id_documento) {
    if (!id_documento) return null
    console.log('[contratosService] GET /documentos/download/' + id_documento)
    try {
      // esperar que api.get aceite terceiro parâmetro com responseType
      const response = await api.get(`/documentos/download/${id_documento}`, {
        responseType: 'blob',
      })
      // se a camada api retornar só o blob, response deverá ser Blob; mas em muitos wrappers é response object.
      // tentamos detectar common shapes:
      let blob = null
      let filename = `documento-${id_documento}`
      let contentType = ''

      // Caso api.get retorne um axios-like response:
      if (response && response.data && response.headers) {
        blob = response.data
        contentType = response.headers['content-type'] || ''
        const cd = response.headers['content-disposition']
        if (cd) {
          const m = /filename\*?=(?:UTF-8'')?["']?([^;"']+)["']?/.exec(cd)
          if (m && m[1]) filename = decodeURIComponent(m[1])
        }
      } else if (response instanceof Blob) {
        blob = response
      } else {
        // fallback: if response is raw blob-like
        blob = response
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

  /**
   * Busca metadados do documento (GET /documentos/{id})
   */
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

  /**
   * Atualiza metadados do documento (PUT /documentos/{id})
   */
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

  /**
   * Remove documento (DELETE /documentos/{id})
   */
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
