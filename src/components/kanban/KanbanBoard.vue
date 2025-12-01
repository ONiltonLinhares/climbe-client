<template>
  <div>
    <div class="filtros mb-3">
      <div class="form-inline">
        <input v-model="q" @input="onSearchInput" class="form-control" placeholder="Buscar..." />
        <select v-model="filter" @change="onFilterChange" class="form-select ms-2">
          <option value="todos">Todos</option>
          <option value="a_fazer">A Fazer</option>
          <option value="em_andamento">Em Andamento</option>
          <option value="concluida">Concluída</option>
        </select>
      </div>

      <div>
        <button class="btn-add-contrato" @click="openCreate" title="Nova tarefa"><i class="bi bi-plus"></i></button>
      </div>
    </div>

    <div class="container-fluid main-container">
      <div class="row">
        <div class="col-12">
          <div class="d-flex gap-3 board">
            <KanbanColumn
              v-for="col in columns"
              :key="col.key"
              :title="col.title"
              :statusKey="col.key"
              :items="filteredByStatus(col.key)"
              @edit="openEdit"
              @delete="confirmDelete"
              @moved="onColumnMoved"
            />
          </div>
        </div>
      </div>
    </div>

    <ModalCriarTarefa v-if="modalOpen && modalMode === 'create'" :statusPadrao="modalStatus" @close="closeModal" @save="onModalSave" />
    <ModalEditarTarefa v-if="modalOpen && modalMode === 'edit'" :tarefa="editingTask" @close="closeModal" @save="onModalSave" />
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
      modalStatus: 'a_fazer',
      modalMode: 'create',
      editingTask: null,
    }
  },
  created() {
    this.store = useKanbanStore()
    this.load()
  },
  methods: {
    async load() {
      await this.store.carregar()
    },
    onSearchInput() {
      // debounce can be added later
    },
    onFilterChange() {
      // noop for now; used by filteredByStatus
    },
    filteredByStatus(statusKey) {
      const list = this.store.porStatus(statusKey) || []
      const q = (this.q || '').toLowerCase().trim()
      if (this.filter !== 'todos' && this.filter !== statusKey) {
        // if user selected a specific filter and it's not this column, return empty
        return []
      }
      if (!q) return list
      return list.filter(t => {
        const titulo = String(t.titulo || '').toLowerCase()
        const desc = String(t.descricao || '').toLowerCase()
        const id = String(t.id || t.id_tarefa || '').toLowerCase()
        return titulo.includes(q) || desc.includes(q) || id.includes(q)
      })
    },
    openCreate() {
      this.modalOpen = true
      this.modalMode = 'create'
      this.modalStatus = 'a_fazer'
    },
    openEdit(tarefa) {
      this.editingTask = { ...tarefa }
      this.modalOpen = true
      this.modalMode = 'edit'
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
        console.error('onModalSave', err)
        alert('Erro ao salvar. Veja o console.')
      } finally {
        this.closeModal()
      }
    },
    async confirmDelete(tarefa) {
      if (!confirm('Excluir tarefa?')) return
      try {
        await this.store.excluir(tarefa.id || tarefa.id_tarefa)
        await this.store.carregar()
      } catch (err) {
        console.error('confirmDelete', err)
        alert('Erro ao excluir. Veja o console.')
      }
    },
    async onColumnMoved({ id, toStatus }) {
      try {
        await this.store.mudarStatus(id, toStatus)
      } catch (err) {
        console.error('onColumnMoved', err)
        await this.store.carregar()
      }
    }
  }
}
</script>

<style scoped>
/* reaproveita classes do seu CSS de contratos */
.main-container { padding: 20px; border-radius: 12px; width: 85vw; overflow: hidden; background-color: #1e293b4a; border: solid 0.2px #475569; font-family: 'Poppins', sans-serif; }
.board { display:flex; gap:18px; align-items:flex-start; overflow-x:auto; padding-bottom:8px; }
.filtros { display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; width:100%; }
.form-control { background: #334155; border: 1px solid #475569; color: white; padding: 8px 10px; border-radius: 8px; }
.form-select { background: #334155; border: 1px solid #475569; color: white; padding: 8px 10px; border-radius: 8px; }
.btn-add-contrato { position: relative; display:inline-flex; align-items:center; justify-content:center; width:40px; height:40px; border-radius:8px; background:#14bfa4; color:#11343e; border:none; box-shadow: 0 2px 14px rgba(29, 233, 182, 0.12); }
@media (max-width: 900px) {
  .main-container { width: 94vw; }
  .board { gap:12px }
}
</style>
