import { api } from "@/services/api/api"

export const dashboardService = {
  async getResumo() {
    const contratos = await api.get("/contratos")
    const propostas = await api.get("/propostas")
    const documentos = await api.get("/documentos")

    return {
      totalContratos: contratos.length,
      propostasEmAnalise: propostas.length,
      documentosEmAnalise: documentos.length,
      valorTotal: contratos.reduce((acc, c) => acc + Number(c.valor_final || 0), 0),
      valorMedio:
        contratos.length > 0
          ? contratos.reduce((acc, c) => acc + Number(c.valor_final || 0), 0) /
            contratos.length
          : 0,
      contratosAVencer: contratos.filter(
        (c) => c.status === "rascunho" || c.status === "suspenso"
      ).length,
    }
  },

  async getContratosPorMes() {
    const contratos = await api.get("/contratos")

    const meses = Array(12).fill(0)

    contratos.forEach((c) => {
      const data = new Date(c.createdAt)
      const mes = data.getMonth()
      meses[mes]++
    })

    return meses
  }
}
