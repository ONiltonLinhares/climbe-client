<template>
  <div class="gradient-bg container">
    <NavBar />
    <div class="mt-3">
      <h2 class="text-white col-12">Cadastrar Empresa</h2>
      <CadastroEmpresa />
    </div>
  </div>
</template>

<script>
import CadastroEmpresa from '@/components/cadastroEmpresa/FormCadastroEmpresa.vue'
import NavBar from '@/components/NavBar.vue'

export default {
  components: {
    CadastroEmpresa,
    NavBar,
  },
}
</script>

<style scoped>
.gradient-bg {
  background: linear-gradient(
    -150deg,
    #101729 0%,
    #15243b 30%,
    #173548 70%,
    #1a4458 85%,
    #26a199 100%
  );
  min-height: 100vh;
  min-width: 100vw;
  overflow-x: hidden;
}
</style>
