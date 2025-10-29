<template>
  <div class="container gradient-bg">
    <NavBar />
    <h1 class="text-white">Calendario</h1>
    <CalendarioComponent />
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import CalendarioComponent from '@/components/calendario/CalendarioComponent.vue'

export default {
  components: {
    NavBar,
    CalendarioComponent,
  },
}
</script>

<style scoped>

.container {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding-top: 150px;
  min-height: 100vh;
  gap: 20px;
  min-width: 100vw;
  overflow-x: hidden;
}

.container h1 {
  color: #ffffff;
  font-size: 1.9rem;
  margin-top: -50px;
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
