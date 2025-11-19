<template>
  <div class="container gradient-bg">
    <NavBar />

    <h2 class="text-white col-12">Reuniões</h2>

    <!-- Componente principal -->
    <ReuniaoComponent
      :reunioes="store.reunioes"
      @abrir-modal="modalAberto = true"
    />

    <!-- Modal -->
    <ModalReuniao
      v-if="modalAberto"
      @close="modalAberto = false"
      @save="handleSaveReuniao"
    />
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import ReuniaoComponent from '@/components/reunioes/ReuniaoComponent.vue'
import ModalReuniao from '@/components/reunioes/ModalReuniao.vue'
import { useReuniaoStore } from '@/stores/reuniaoStore'

export default {
  name: 'ReuniaoView',
  components: { NavBar, ReuniaoComponent, ModalReuniao },

  data() {
    return {
      store: null,
      modalAberto: false,
    }
  },

  created() {
    this.store = useReuniaoStore()
  },

  async mounted() {
    await this.store.listarReunioes()
  },

  methods: {
    async handleSaveReuniao(payload) {
      await this.store.criarReuniao(payload)
      this.modalAberto = false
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
