<template>
  <div class="container gradient-bg">
    <NavBar />
    <h2 class="text-white col-12">Contratos</h2>
    <TabelaContratos :items="contratos" @add-contrato="adicionarContrato" />
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import TabelaContratos from '@/components/contratos/TabelaContratos.vue'
import { contratosService } from '@/services/contratosService'

export default {
  name: 'ContratosView',
  components: { NavBar, TabelaContratos },

  data() {
    return {
      contratosMock: [
        {
          id: '1',
          empresaNome: 'Empresa Alfa',
          propostaNome: 'Proposta Financeira A',
          data_assinatura: '09/03/2024',
          status: 'rascunho',
        },
        {
          id: '2',
          empresaNome: 'Beta Consultoria',
          propostaNome: 'Proposta Digital B',
          data_assinatura: '31/03/2024',
          status: 'ativo',
        },
        {
          id: '3',
          empresaNome: 'Gamma Labs',
          propostaNome: 'Proposta de Parceria C',
          data_assinatura: '14/12/2023',
          status: 'suspenso',
        },
        {
          id: '4',
          empresaNome: 'Delta Engenharia',
          propostaNome: 'Proposta Técnica D',
          data_assinatura: '20/08/2023',
          status: 'encerrado',
        },
        {
          id: '5',
          empresaNome: 'Empresa Alfa',
          propostaNome: 'Proposta Nova E',
          data_assinatura: '14/11/2025',
          status: 'rascunho',
        },
      ],
      contratos: [],
      ultimoId: 5,
    }
  },

  async created() {
    try {
      console.log('[ContratosView] → Buscando contratos da API...')
      const dadosAPI = await contratosService.listar()
      console.log('[ContratosView] → Retorno da API:', dadosAPI)

      if (dadosAPI && Array.isArray(dadosAPI) && dadosAPI.length > 0) {
        // Ajuste: mapear campos para manter compatibilidade com o front
        this.contratos = dadosAPI.map((c) => ({
          id: c.id_contrato ?? c.id ?? '',
          empresaNome: c.empresa?.nome || c.empresaNome || 'Empresa Desconhecida',
          propostaNome: c.proposta?.titulo || c.propostaNome || 'Proposta Desconhecida',
          data_assinatura: c.data_assinatura
            ? new Date(c.data_assinatura).toLocaleDateString('pt-BR')
            : '-',
          status: c.status || 'rascunho',
        }))
        this.ultimoId = this.contratos.length
      } else {
        console.warn('[ContratosView] → API vazia ou indisponível, usando mock.')
        this.contratos = [...this.contratosMock]
      }
    } catch (e) {
      console.error('[ContratosView] → Erro ao carregar contratos:', e)
      this.contratos = [...this.contratosMock]
    }
  },

  methods: {
    async adicionarContrato(contrato) {
      console.log('[ContratosView] → Novo contrato recebido do modal:', contrato)

      try {
        const salvo = await contratosService.salvar(contrato)
        console.log('[ContratosView] → Resposta da API ao salvar:', salvo)

        if (salvo) {
          this.contratos.push({
            id: salvo.id_contrato ?? salvo.id ?? String(this.ultimoId + 1),
            empresaNome: salvo.empresa?.nome || contrato.empresaNome || 'Empresa Desconhecida',
            propostaNome:
              salvo.proposta?.titulo || contrato.propostaNome || 'Proposta Desconhecida',
            data_assinatura: salvo.data_assinatura
              ? new Date(salvo.data_assinatura).toLocaleDateString('pt-BR')
              : contrato.data_assinatura,
            status: salvo.status || contrato.status,
          })
        } else {
          // Fallback local
          this.ultimoId++
          contrato.id = String(this.ultimoId)
          this.contratos.push({ ...contrato })
        }
      } catch (e) {
        console.error('[ContratosView] → Erro ao salvar contrato:', e)
        this.ultimoId++
        contrato.id = String(this.ultimoId)
        this.contratos.push({ ...contrato })
      }
    },
  },
}
</script>
<style scoped>
.container {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  gap: 20px;
  min-width: 100vw;
  overflow-x: hidden;
}

.gradient-bg {
  background: transparent;
}
</style>
