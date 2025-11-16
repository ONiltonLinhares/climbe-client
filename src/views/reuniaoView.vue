<template>
  <div class="main-container">
    <NavBar />
    <ReuniaoComponent />
  </div>
</template>

<script>
import ReuniaoComponent from '@/components/reuniao/ReuniaoComponent.vue'
import NavBar from '@/components/NavBar.vue'

export default {
  components: {
    ReuniaoComponent,
    NavBar,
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
</style>
