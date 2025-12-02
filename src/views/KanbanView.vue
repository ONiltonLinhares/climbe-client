<template>
  <div class="container gradient-bg">
    <NavBar />
    <h2 class="text-white col-12">Tarefas</h2>
    <div class="board-wrapp w-100">
      <BoardComponent :search="q" />
    </div>
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import BoardComponent from '@/components/kanban/KanbanBoard.vue'

export default {
  name: 'KanbanView',
  components: { NavBar, BoardComponent },
  data() {
    return { q: '' }
  },
}
</script>

<style scoped>
.container {
  margin: 0;
  min-height: 100vh;
  min-width: 100vw;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  overflow-x: hidden;
}

.board-wrapp {
  width: 100%;
  max-width: 1200px;
  display: flex;
  justify-content: center;
}
</style>
