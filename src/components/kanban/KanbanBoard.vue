<template>
  <div>
    <!-- Filtros + Busca -->
    <div class="filtros-row">
      <div class="filtros-right">
        <input
          v-model="q"
          @input="onSearchInput"
          class="form-control"
          placeholder="Buscar..."
        />

        <select v-model="filter" @change="onFilterChange" class="form-select">
          <option value="todos">Todos</option>
          <option value="a_fazer">A Fazer</option>
          <option value="em_andamento">Em Andamento</option>
          <option value="concluida">Concluída</option>
        </select>
      </div>
    </div>

    <!-- Colunas -->
    <div class="board">
      <KanbanColumn
        v-for="col in columns"
        :key="col.key"
        :title="col.title"
        :statusKey="col.key"
        :items="filteredByStatus(col.key)"
        @edit="openEdit"
        @delete="confirmDelete"
        @create-here="openCreateInColumn"
        @moved="onColumnMoved"
      />
    </div>

    <!-- Modal CREATE -->
    <ModalCriarTarefa
      v-if="modalOpen && modalMode === 'create'"
      :statusPadrao="modalStatus"
      @close="closeModal"
      @save="onModalSave"
    />

    <!-- Modal EDIT -->
    <ModalEditarTarefa
      v-if="modalOpen && modalMode === 'edit'"
      :tarefa="editingTask"
      @close="closeModal"
      @save="onModalSave"
    />
  </div>
</template>

<script>
import KanbanColumn from './KanbanColumn.vue'
import ModalCriarTarefa from './ModalCriarTarefa.vue'
import ModalEditarTarefa from './ModalEditarTarefa.vue'
import { useKanbanStore } from '@/stores/kanbanStore'

export default {
  name: 'KanbanBoard',
  components: { KanbanColumn, ModalCriarTarefa, ModalEditarTarefa },

  data() {
    return {
      store: null,
      q: '',
      filter: 'todos',

      columns: [
        { key: 'a_fazer', title: 'A Fazer' },
        { key: 'em_andamento', title: 'Em Andamento' },
        { key: 'concluida', title: 'Concluídas' }
      ],

      modalOpen: false,
      modalMode: 'create',
      modalStatus: 'a_fazer',
      editingTask: null
    }
  },

  created() {
    this.store = useKanbanStore()
    this.store.carregar()
  },

  methods: {
    onSearchInput() {},
    onFilterChange() {},

    filteredByStatus(statusKey) {
      const list = this.store.porStatus(statusKey)
      const search = this.q.toLowerCase()

      if (this.filter !== 'todos' && this.filter !== statusKey) return []

      if (!search) return list

      return list.filter(t =>
        (t.titulo || '').toLowerCase().includes(search) ||
        (t.descricao || '').toLowerCase().includes(search) ||
        String(t.id || t.id_tarefa).includes(search)
      )
    },

    // Criar
    openCreate() {
      this.modalMode = 'create'
      this.modalStatus = 'a_fazer'
      this.modalOpen = true
    },

    openCreateInColumn(status) {
      this.modalMode = 'create'
      this.modalStatus = status
      this.modalOpen = true
    },

    // Editar
    openEdit(tarefa) {
      this.modalMode = 'edit'
      this.editingTask = { ...tarefa }
      this.modalOpen = true
    },

    closeModal() {
      this.modalOpen = false
      this.editingTask = null
    },

    // Criar ou Atualizar
    async onModalSave(payload, id) {
      try {
        if (id) {
          await this.store.atualizar(id, payload)
        } else {
          await this.store.criar(payload)
        }
        await this.store.carregar()
      } catch (e) {
        console.error(e)
        alert('Erro ao salvar')
      }

      this.closeModal()
    },

    async confirmDelete(tarefa) {
      if (!confirm('Excluir tarefa?')) return

      const id = tarefa.id || tarefa.id_tarefa
      await this.store.excluir(id)
      await this.store.carregar()
    },

    // --- ATUALIZAÇÃO DE STATUS AO MOVER ---
    async onColumnMoved({ id, toStatus }) {
      try {
        console.log("Movendo:", id, "->", toStatus)

        const tarefa = this.store.tarefas.find(t =>
          t.id == id || t.id_tarefa == id
        )

        if (!tarefa) {
          console.warn("Tarefa não encontrada no store ao mover")
          return
        }

        if (tarefa.status === toStatus) return

        await this.store.mudarStatus(id, toStatus)
        await this.store.carregar()
      } catch (err) {
        console.error("Erro ao mover tarefa:", err)
      }
    }
  }
}
</script>

<style scoped>
.filtros-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.filtros-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin: auto;



  gap: 10px;
}

.form-control,
.form-select {
  background: #334155;
  border: 1px solid #475569;
  color: white;
  border-radius: 8px;
  padding: 8px 10px;
}

.btn-add {
  width: 40px;
  height: 40px;
  background: #14bfa4;
  border: none;
  border-radius: 8px;
  color: #11343e;
}

.board {
  display: flex;
  gap: 18px;
  padding-top: 10px;
  overflow-x: auto;

}
</style>
