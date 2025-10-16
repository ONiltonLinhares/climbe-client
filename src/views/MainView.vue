<template>
  <div class="main-container text-white">
    <nav-bar></nav-bar>
    <h1>Bem-vindo à Página Principal!</h1>
    <p v-if="authStore.user">
      Você está logado como:
      <strong>{{ authStore.currentUser }}</strong>
    </p>
    <button @click="authStore.logout()">Sair (Logout)</button>
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import { useAuthStore } from '@/stores/auth/auth'

export default {
  components: {
    NavBar,
  },
  computed: {
    authStore() {
      return useAuthStore()
    },
  },
}
</script>

<style scoped>
.main-container {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 20px;
  min-width: 100vw;
  overflow-x: hidden;
  background: linear-gradient(
    -150deg,
    #101729 0%,
    #15243b 30%,
    #173548 70%,
    #1a4458 85%,
    #26a199 100%
  );
}

button {
  padding: 10px 20px;
  cursor: pointer;
}
</style>
