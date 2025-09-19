<template>
  <div class="container gradient-bg">
    <NavBar />
    <h1 class="text-white">Contratos</h1>
    <TabelaContratos />
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue';
import TabelaContratos from '@/components/contratos/TabelaContratos.vue';

export default {
  components: {
    NavBar,
    TabelaContratos,
  },
};
</script>

<style scoped>
.container {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 20px;
  min-width: 100vw;
  overflow-x: hidden;
}

.gradient-bg {
  background: linear-gradient(
    -150deg,
    #101729 0%,
    #15243b 30%,
    #173548 70%,
    #1a4458 85%,
    #26a199 100%
  );
}
</style>
