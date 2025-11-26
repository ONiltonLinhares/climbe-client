<template>
  <div class="gradient-bg container">
    <NavBar />
    <div class="propostas-content">
      <h2 class="text-white col-12">Propostas</h2>
      <PropostasComponent />
    </div>
  </div>
</template>

<script>
import PropostasComponent from '@/components/propostas/PropostasComponent.vue'
import NavBar from '@/components/NavBar.vue'

export default {
  components: {
    PropostasComponent,
    NavBar,
  },
}
</script>

<style scoped>
.gradient-bg {
  background: transparent;
  min-height: 100vh;
  min-width: 100vw;
  padding-bottom: 40px;
}

.propostas-content {
  margin-top: 20px;
}
</style>
