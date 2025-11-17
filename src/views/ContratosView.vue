<!-- src/views/ContratosView.vue -->
<template>
  <div class="container gradient-bg">
    <NavBar />
    <h2 class="text-white col-12">Contratos</h2>
    <TabelaContratos @refresh="carregarTudo" />

  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import TabelaContratos from '@/components/contratos/TabelaContratos.vue'
import { useContratoStore } from '@/stores/contratoStore'

export default {
  components: { NavBar, TabelaContratos },
  setup() {},
  data() {
    return {
      store: useContratoStore()
    }
  },
  methods: {
    async carregarTudo() {
      await this.store.listarEmpresas()
      await this.store.listarPropostas()
      await this.store.listarContratos()
    }
  },
  mounted() {
    this.carregarTudo()
  }
}
</script>

<style scoped>
.container { margin: 0; display:flex; flex-direction: column; align-items: center; min-height: 100vh; gap:20px; min-width:100vw; overflow-x:hidden; }
.gradient-bg { background: transparent; }
</style>
