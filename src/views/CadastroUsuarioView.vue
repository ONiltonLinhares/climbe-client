<template>
  <div class="gradient-bg">
    <NavBar />
    <div class="">
      <h1 class="text-light">Cadastrar Usuário</h1>
      <CadastroUsuario />
    </div>
  </div>
</template>

<script>
import CadastroUsuario from '@/components/cadastroUsuario/FormCadastroUsuario.vue'
import NavBar from '@/components/NavBar.vue'

export default {
  components: {
    CadastroUsuario,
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
