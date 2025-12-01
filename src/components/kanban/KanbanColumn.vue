<template>
  <div class="column card-reuniao p-2" :class="{ 'empty-column': items.length === 0 }">
    <div class="card-top">
      <div class="title">{{ title }}</div>
      <div class="badges">
        <span class="badge tipo s-default">{{ items.length }} tarefas</span>
        <button class="mini" @click="openCreateHere" title="Adicionar">+</button>
      </div>
    </div>

    <draggable
      v-model="localList"
      :group="{ name: 'tasks', pull: true, put: true }"
      item-key="id"
      @change="onChange"
      :animation="180"
      class="list"
    >
      <template #item="{ element }">
        <slot name="card" :element="element">
          <KanbanCard :tarefa="element" @editar="emitEdit" @deletar="emitDelete" />
        </slot>
      </template>
    </draggable>

    <div v-if="localList.length === 0" class="vazio">Nenhuma tarefa</div>
  </div>
</template>

<script>
import KanbanCard from './KanbanCard.vue'
import Draggable from 'vuedraggable'

export default {
  name: 'KanbanColumn',
  components: { KanbanCard, Draggable },
  props: {
    title: { type: String, required: true },
    statusKey: { type: String, required: true },
    items: { type: Array, default: () => [] },
  },
  data() {
    return {
      localList: Array.isArray(this.items) ? [...this.items] : []
    }
  },
  watch: {
    items: {
      handler(v) { this.localList = Array.isArray(v) ? [...v] : [] },
      deep: true
    }
  },
  methods: {
    emitEdit(tarefa) { this.$emit('edit', tarefa) },
    emitDelete(tarefa) { this.$emit('delete', tarefa) },
    openCreateHere() { this.$emit('create-here', this.statusKey) },
    onChange(evt) {
      if (!evt || !evt.moved) return
      const moved = evt.moved.element
      this.$emit('moved', { id: moved.id || moved.id_tarefa, toStatus: this.statusKey })
    }
  }
}
</script>

<style scoped>
.column { width: 340px; min-width: 260px; background: #0f1720; border: 1px solid #334155; border-radius: 12px; padding: 10px; color: #e6eef8; box-shadow: 0 8px 20px rgba(0,0,0,0.35); }
.card-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; }
.title { font-weight:700; color:#e6f0f6; font-size:1rem; max-width:70%; }
.list { min-height: 120px; display:flex; flex-direction:column; gap:10px; }
.vazio { padding:12px; color: #9ca3af; text-align:center; }
.mini { background: transparent; border: 1px solid #334155; color: #cbd5e1; padding:6px 8px; border-radius:6px; cursor:pointer; }
</style>
