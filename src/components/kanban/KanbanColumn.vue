<template>
  <div class="column card-reuniao p-2">
    <div class="card-top">
      <div class="title">{{ title }}</div>

      <div class="badges">
        <span class="badge tipo s-default">{{ localList.length }} tarefas</span>
        <button class="mini" @click="openCreateHere">+</button>
      </div>
    </div>

    <draggable
      :list="localList"
      item-key="id_tarefa"
      :group="{ name: 'tasks', pull: true, put: true }"
      @change="onChange"
      :animation="150"
      class="list"
    >
      <template #item="{ element }">
        <KanbanCard :tarefa="element" @editar="emitEdit" @deletar="emitDelete" />
      </template>
    </draggable>
    <div v-if="localList.length === 0" class="vazio">Nenhuma tarefa</div>
    <button class="bottom-add-button" @click="openCreateHere">+</button>
  </div>
</template>

<script>
import KanbanCard from './KanbanCard.vue'
import Draggable from 'vuedraggable'

export default {
  name: 'KanbanColumn',
  components: { KanbanCard, Draggable },

  props: {
    title: String,
    statusKey: String,
    items: Array,
  },

  data() {
    return {
      localList: [],
    }
  },

  mounted() {
    this.localList = this.normalize(this.items)
  },

  watch: {
    items: {
      deep: true,
      handler(v) {
        this.localList = this.normalize(v)
      },
    },
  },

  methods: {
    normalize(arr) {
      if (!Array.isArray(arr)) return []
      return arr.map((el) => ({
        ...el,
        id_tarefa: el.id_tarefa ?? el.id,
      }))
    },

    emitEdit(t) {
      this.$emit('edit', t)
    },

    emitDelete(t) {
      this.$emit('delete', t)
    },

    openCreateHere() {
      this.$emit('create-here', this.statusKey)
    },

    onChange(evt) {
  
      if (evt.moved) {
        const moved = evt.moved.element
        this.$emit('moved', {
          id: moved.id_tarefa,
          toStatus: this.statusKey,
        })
        return
      }

      if (evt.added) {
        const added = evt.added.element
        this.$emit('moved', {
          id: added.id_tarefa,
          toStatus: this.statusKey,
        })
      }
    },
  },
}
</script>

<style scoped>
.column {
  width: 340px;
  min-width: 260px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 10px;
  color: #e6eef8;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
}
.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.title {
  font-weight: 700;
  color: #e6f0f6;
  font-size: 1rem;
}
.list {
  min-height: 120px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.vazio {
  padding: 12px;
  color: #9ca3af;
  text-align: center;
}
.mini {
  background: transparent;
  border: 1px solid #334155;
  color: #cbd5e1;
  padding: 6px 8px;
  border-radius: 6px;
  cursor: pointer;
}
.bottom-add-button {
  margin-top: 8px;
  background: #334158;
  border: 1px solid #334155;
  color: #cbd5e1;
  padding: 6px 8px;
  border-radius: 6px;
  width: 100%;
  cursor: pointer;
}
.badges {
  display: flex;
  align-items: center;
  gap: 8px;
}
.badge {
  padding: 4px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.02);
  color: #cbd5e1;
  border: 1px solid rgba(255, 255, 255, 0.02);
  font-weight: 600;
  font-size: 0.85rem;
}
</style>
