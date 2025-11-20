import { api } from './api/api'

export const dashboardService = {
  async loadCards() {
    const [contratos, propostas, documentos] = await Promise.all([
      api.get('/contratos'),
      api.get('/propostas'),
      api.get('/documentos'),
    ])

    const totalContratos = contratos.length

    const propostasEmAnalise = propostas.filter(
      (p) => p.status === 'analise' || p.status === 'em_analise'
    ).length

    const documentosEmAnalise = documentos.filter(
      (d) => d.is_bloqueado === true || d.tipo === 'analise'
    ).length

    const valorTotal = contratos.reduce(
      (acc, c) => acc + Number(c.valor_final || 0),
      0
    )

    const valorMedio = totalContratos > 0 ? valorTotal / totalContratos : 0

    const contratosAVencer = contratos.filter((c) => {
      const assinatura = new Date(c.data_assinatura)
      const hoje = new Date()
      const diff = assinatura - hoje
      return diff > 0 && diff <= 60 * 24 * 60 * 60 * 1000 // 60 dias
    }).length

    return {
      totalContratos,
      propostasEmAnalise,
      documentosEmAnalise,
      valorTotal,
      valorMedio,
      contratosAVencer,
    }
  },
}
