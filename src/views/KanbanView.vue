<template>
  <div class="container gradient-bg">
    <NavBar />
    <div class="header-row w-100 d-flex align-items-center justify-content-between">
      <h2 class="page-title">Atividades</h2>
    </div>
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
    return {
      q: ''
    }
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
  gap: 18px;
  padding: 18px;
  box-sizing: border-box;
}

.header-row {
  width: 100%;
  max-width: 1200px;
}

.page-title {
  margin: 0;
  color: #ffffff;
  font-weight: 700;
}

.search-box {
  width: 280px;
}

.board-wrapp {
  width: 100%;
  max-width: 1200px;
}
@media (max-width: 900px) {
  .search-box { width: 160px; }
  .board-wrapp { padding: 0 8px; }
}
</style>
