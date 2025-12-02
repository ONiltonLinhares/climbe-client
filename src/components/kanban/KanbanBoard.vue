<template>
  <div>
    <div class="filtros">
      <div>
        <div class="input-group">
          <i class="bi bi-search"></i>
          <input
            v-model="q"
            @input="onSearchInput"
            class="form-control input-pesquisa"
            placeholder="Buscar tarefa por ID ou nome"
          />
        </div>
      </div>
      <select v-model="filter" @change="onFilterChange" class="select-filtro">
        <option value="todos">Todos</option>
        <option value="a_fazer">A Fazer</option>
        <option value="em_andamento">Em Andamento</option>
        <option value="concluida">Concluída</option>
      </select>
    </div>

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

    <ModalCriarTarefa
      v-if="modalOpen && modalMode === 'create'"
      :statusPadrao="modalStatus"
      @close="closeModal"
      @save="onModalSave"
    />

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
        { key: 'concluida', title: 'Concluída' },
      ],
      modalOpen: false,
      modalStatus: 'a_fazer',
      modalMode: 'create',
      editingTask: null,
    }
  },

  created() {
    this.store = useKanbanStore()
    this.store.carregar()
  },

  methods: {
    filteredByStatus(statusKey) {
      const list = this.store.porStatus(statusKey) || []
      const search = this.q.trim().toLowerCase()

      if (this.filter !== 'todos' && this.filter !== statusKey) return []

      if (!search) return list

      return list.filter((t) => {
        return (
          (t.titulo || '').toLowerCase().includes(search) ||
          (t.descricao || '').toLowerCase().includes(search) ||
          String(t.id || t.id_tarefa).includes(search)
        )
      })
    },

    openCreate() {
      this.modalStatus = 'a_fazer'
      this.modalMode = 'create'
      this.modalOpen = true
    },

    openCreateInColumn(status) {
      this.modalStatus = status
      this.modalMode = 'create'
      this.modalOpen = true
    },

    openEdit(t) {
      this.editingTask = { ...t }
      this.modalMode = 'edit'
      this.modalOpen = true
    },

    closeModal() {
      this.modalOpen = false
      this.editingTask = null
    },

    async onModalSave(payload, id) {
      try {
        if (id) await this.store.atualizar(id, payload)
        else await this.store.criar(payload)

        await this.store.carregar()
      } catch (err) {
        console.error(err)
      }
      this.closeModal()
    },

    async confirmDelete(tarefa) {
      if (!confirm('Excluir tarefa?')) return
      const id = tarefa.id || tarefa.id_tarefa
      await this.store.excluir(id)
      await this.store.carregar()
    },

    // -------------- CORRIGIDO AQUI ---------------
    async onColumnMoved({ id, toStatus }) {
      try {
        const realId = typeof id === 'string' ? Number(id) : id

        const tarefa = this.store.tarefas.find((t) => t.id === realId || t.id_tarefa === realId)

        if (!tarefa) {
          console.warn('Tarefa não encontrada ao arrastar:', id)
          return
        }

        if (tarefa.status === toStatus) return

        await this.store.mudarStatus(realId, toStatus)
        await this.store.carregar()
      } catch (err) {
        console.error('Erro ao mover tarefa:', err)
      }
    },
  },
}
</script>

<style scoped>
.filtros {
  display: flex;
  justify-content: center;
  gap: 12px;
  align-items: center;
  margin-bottom: 12px;
  width: 100%;
}
.select-filtro {
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid #475569;
  background-color: #1e293b6f;
  color: white;
  font-size: 0.95rem;
  min-width: 150px;
}

.select-filtro:focus {
  outline: none;
  border-color: #888;
}
.form-control::placeholder {
  color: rgba(255, 255, 255, 0.688);
}
.input-group {
  color: #fff;
  align-items: center;
  justify-content: space-evenly;
  border: solid 0.2px #475569;
  border-radius: 25px;
  background-color: #1e293b6f;
  padding-left: 10px;
}

.input-group i {
  color: #ffffff8c;
}

.form-control:focus {
  box-shadow: none;
}

.input-pesquisa {
  min-width: 250px;
  width: 35vw;
  background-color: #1e293b6f;
  border: none;
  border-radius: 25px;
  color: white;
}

.board {
  display: flex;
  gap: 25px;
  padding-top: 10px;
  overflow-x: auto;
}
</style>
