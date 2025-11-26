<template>
  <div class="container gradient-bg">
    <NavBar />
    <h2 class="text-white col-12">Contratos</h2>

    <TabelaContratos
      :items="contratos"
      @add-contrato="handleAddContrato"
      @delete-contrato="handleDeleteContrato"
    />
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import TabelaContratos from '@/components/contratos/TabelaContratos.vue'
import { useContratoStore } from '@/stores/contratoStore'

export default {
  name: 'ContratosView',
  components: { NavBar, TabelaContratos },

  data() {
    return {
      contratoStore: null,
    }
  },

  created() {
    this.contratoStore = useContratoStore()
  },

  async mounted() {
    // carregar dados via store (Pinia)
    await this.contratoStore.listarEmpresas()
    await this.contratoStore.listarPropostas()
    await this.contratoStore.listarContratos()
  },

  computed: {
    contratos() {
      return this.contratoStore ? this.contratoStore.contratos : []
    },
  },

  methods: {
    async handleAddContrato(payload) {
      console.log('[ContratosView] add-contrato recebido:', payload)

      // Se payload já tem id_contrato (retorno do backend), recarregar lista para manter consistência
      if (payload && payload.id_contrato) {
        await this.contratoStore.listarContratos()
        return
      }

      // Senão, tentar criar via store
      try {
        const created = await this.contratoStore.criarContrato(payload)
        if (!created) {
          console.warn(
            '[ContratosView] Não foi possível persistir no backend; atualizando lista localmente',
          )
          await this.contratoStore.listarContratos()
        }
      } catch (e) {
        console.error('[ContratosView] erro handleAddContrato:', e)
      }
    },

    async handleDeleteContrato(id_contrato) {
      console.log('[ContratosView] delete solicitado id_contrato:', id_contrato)
      const ok = await this.contratoStore.removerContrato(id_contrato)
      if (!ok) {
        console.warn('[ContratosView] exclusão falhou no backend; recarregando lista')
        await this.contratoStore.listarContratos()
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
