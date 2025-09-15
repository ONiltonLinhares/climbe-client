<template>
  <div class="main-container container">
    <NavBar/>
    <h1>Bem-vindo à Página Principal!</h1>
    <p v-if="authStore.user">
      Você está logado como: <strong>{{ authStore.user.email }}</strong>
    </p>
    <button @click="authStore.logout()">Sair (Logout)</button>
  </div>
</template>

<script setup>
import NavBar from '@/components/auth/NavBar.vue';
import { useAuthStore } from '@/stores/auth';
const authStore = useAuthStore();
</script>

<style scoped>
.main-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  gap: 20px;
}

button {
  padding: 10px 20px;
  cursor: pointer;
}
</style>
