<template>
  <div class="kanban-wrapper">
    <div class="main-container">
      <div class="kanban-columns">
        <KanbanColumn
          title="Agendada"
          status="agendada"
          :tasks="tasksAgendada"
          @update-task="updateTaskStatus"
          @edit-task="abrirEdicao"
          @delete-task="removerTarefa"
        />

        <KanbanColumn
          title="Em andamento"
          status="em_andamento"
          :tasks="tasksEmAndamento"
          @update-task="updateTaskStatus"
          @edit-task="abrirEdicao"
          @delete-task="removerTarefa"
        />

        <KanbanColumn
          title="Finalizada"
          status="finalizada"
          :tasks="tasksFinalizada"
          @update-task="updateTaskStatus"
          @edit-task="abrirEdicao"
          @delete-task="removerTarefa"
        />
      </div>

      <button class="btn-add" @click="modalAberto = true">
        <i class="bi bi-plus"></i>
      </button>

      <ModalCriarTarefa v-if="modalAberto" @close="modalAberto = false" @save="criarTarefa" />
    </div>
  </div>
</template>

<script>
import { useKanbanStore } from '@/stores/kanbanStore'
import KanbanColumn from './KanbanColumn.vue'
import ModalCriarTarefa from './ModalCriarTarefa.vue'

export default {
  name: 'KanbanComponent',
  components: { KanbanColumn, ModalCriarTarefa },

  data() {
    return {
      modalAberto: false,
      tarefaParaEditar: null,
    }
  },

  computed: {
    store() {
      return useKanbanStore()
    },

    tasksAgendada() {
      return this.store.tarefas.filter((t) => t.status === 'agendada')
    },
    tasksEmAndamento() {
      return this.store.tarefas.filter((t) => t.status === 'em_andamento')
    },
    tasksFinalizada() {
      return this.store.tarefas.filter((t) => t.status === 'finalizada')
    },
  },

  async mounted() {
    await this.store.listarTarefas()
  },

  methods: {
    async criarTarefa(nova) {
      await this.store.criarTarefa(nova)
      this.modalAberto = false
    },

    async updateTaskStatus({ id, status }) {
      await this.store.atualizarTarefa(id, { status })
    },
    abrirEdicao(task) {
      this.tarefaParaEditar = { ...task }
      this.modalAberto = true
    },

    async removerTarefa(id) {
      await this.store.removerTarefa(id)
    },

    async salvarTarefaEditada(data) {
      if (this.tarefaParaEditar) {
        await this.store.atualizarTarefa(this.tarefaParaEditar.id, data)
        this.tarefaParaEditar = null
      } else {
        await this.store.criarTarefa(data)
      }
      this.modalAberto = false
    },
  },
}
</script>

<style scoped>
.kanban-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
}
.main-container {
  width: 90vw;
  padding: 20px;
  background-color: #1e293b4a;
  border: 1px solid #475569;
  border-radius: 12px;
}
.kanban-columns {
  display: flex;
  gap: 14px;
  width: 100%;
}

.kanban-column {
  flex: 1;
  min-width: 260px;
  max-width: 320px; /* 🟢 agora as colunas ficam menores */
}

.btn-add {
  position: fixed;
  bottom: 28px;
  right: 28px;
  background: #14bfa4;
  width: 56px;
  height: 56px;
  border: none;
  border-radius: 50%;
  color: #11343e;
  font-size: 1.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 14px rgba(29, 233, 182, 0.22);
}
</style>
