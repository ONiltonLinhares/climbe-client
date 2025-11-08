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
import { fetchContratos, salvarContratoAPI } from '@/services/contratosService'

export default {
  components: { NavBar, TabelaContratos },

  data() {
    return {
      contratosMock: [
        { id: '001', cliente: 'Empresa 1', criacao: '22/08/2023', vencimento: '23/09/2026', status: 'Ativo' },
        { id: '002', cliente: 'Climbe Mock', criacao: '12/06/2022', vencimento: '12/07/2024', status: 'Expirado' },
        { id: '003', cliente: 'JYP Entertainment', criacao: '02/08/2024', vencimento: '02/09/2026', status: 'Em Análise' },
      ],
      contratos: [],
      ultimoId: 3,
    }
  },

  methods: {
    async adicionarContrato(contrato) {
      const salvo = await salvarContratoAPI(contrato)

      if (salvo) {
        this.contratos.push(salvo) // voltou da API
      } else {
        this.ultimoId = Number(this.ultimoId) || 3
        this.ultimoId++
        contrato.id = String(this.ultimoId).padStart(3, '0')
        this.contratos.push({ ...contrato })
      }
    }
  },

  async mounted() {
    const dadosAPI = await fetchContratos()

    if (dadosAPI) {
      this.contratos = dadosAPI
      this.ultimoId = dadosAPI.length
    } else {
      this.contratos = [...this.contratosMock]
    }
  }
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
