import { api } from './api/api'

export const contratosService = {
  async listar() {
    console.log('[ContratosService] → GET /contratos')
    try {
      const data = await api.get('/contratos')
      console.log('[ContratosService] Dados recebidos:', data)
      return data
    } catch (e) {
      console.warn('[ContratosService] API indisponível, usando mock.')
      return null
    }
  },

  async salvar(contrato) {
    console.log('[ContratosService] → POST /contratos', contrato)
    try {
      const data = await api.post('/contratos', contrato)
      console.log('[ContratosService] Contrato salvo com sucesso:', data)
      return data
    } catch (e) {
      console.warn('[ContratosService] Falha ao salvar contrato na API.', e)
      return null
    }
  },
  // -----------------------------------------------------------------------------------
  // Métodos preparados para integração futura de selects no modal (ainda comentados)
  // -----------------------------------------------------------------------------------
  /*
  async listarEmpresas() {
    console.log('[ContratosService] → GET /empresas')
    try {
      const data = await api.get('/empresas')
      console.log('[ContratosService] Empresas recebidas:', data)
      return data
    } catch (e) {
      console.warn('[ContratosService] Falha ao carregar empresas. Usando mock.')
      return null
    }
  },

  async listarPropostas() {
    console.log('[ContratosService] → GET /propostas')
    try {
      const data = await api.get('/propostas')
      console.log('[ContratosService] Propostas recebidas:', data)
      return data
    } catch (e) {
      console.warn('[ContratosService] Falha ao carregar propostas. Usando mock.')
      return null
    }
  },
  */
  // -----------------------------------------------------------------------------------
  // Mock local (usado no modal enquanto a integração não é ativada)
  // -----------------------------------------------------------------------------------
  getEmpresasMock() {
    return [
      { id: 1, nome: 'Empresa XPTO' },
      { id: 2, nome: 'Climbe Ltda' },
      { id: 3, nome: 'TechNova Soluções' },
    ]
  },

  getPropostasMock() {
    return [
      { id: 1, nome: 'Proposta A - Site Corporativo' },
      { id: 2, nome: 'Proposta B - Aplicativo Mobile' },
      { id: 3, nome: 'Proposta C - Consultoria Digital' },
    ]
  },
}
