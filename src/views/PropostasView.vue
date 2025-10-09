<template>
  <div class="gradient-bg">
    <NavBar />
    <div class="propostas-content">
      <h1 class="text-light titulo-propostas">Propostas</h1>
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
  background: linear-gradient(-150deg,
      #101729 0%,
      #15243b 30%,
      #173548 70%,
      #1a4458 85%,
      #26a199 100%);
  min-height: 100vh;
  min-width: 100vw;
  padding-bottom: 40px;
}

.propostas-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 36px;
}

.titulo-propostas {
  font-size: 2.5rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 0.7em;
}
</style>
