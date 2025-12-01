<template>
  <div class="task-card" :draggable="true">
    <div class="task-top">
      <div class="title">{{ tarefa.titulo || tarefa.nome || '—' }}</div>
      <div class="icons">
        <button class="icon-btn" @click.stop="$emit('editar', tarefa)" title="Editar">
          <i class="bi bi-pencil"></i>
        </button>
        <button class="icon-btn del" @click.stop="$emit('deletar', tarefa)" title="Excluir">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    </div>

    <div class="desc" v-if="tarefa.descricao">{{ tarefa.descricao }}</div>

    <div class="meta d-flex justify-content-between align-items-center">
      <small>#{{
        tarefa.id || tarefa.id_tarefa || ''
      }}</small>
      <div>
        <span class="status-badge" :class="statusClass">{{ statusLabel }}</span>
        <small class="ms-2">{{ formattedDate }}</small>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'KanbanCard',
  props: { tarefa: { type: Object, required: true } },
  computed: {
    statusLabel() {
      const s = (this.tarefa.status || '').toLowerCase()
      if (s === 'a_fazer') return 'A Fazer'
      if (s === 'em_andamento') return 'Em andamento'
      if (s === 'concluida') return 'Concluída'
      return s || '—'
    },
    statusClass() {
      const s = (this.tarefa.status || '').toLowerCase()
      if (s === 'a_fazer') return 'status-rascunho'
      if (s === 'em_andamento') return 'status-suspenso'
      if (s === 'concluida') return 'status-encerrado'
      return ''
    },
    formattedDate() {
      const d = this.tarefa.criado_em || this.tarefa.criadoEm || this.tarefa.created_at || this.tarefa.createdAt || null
      if (!d) return ''
      try {
        const dt = new Date(d)
        return dt.toLocaleDateString('pt-BR')
      } catch (e) {
        return d
      }
    }
  }
}
</script>

<style scoped>
.task-card { background: #1e293b; border: 1px solid #334155; padding: 10px; border-radius: 8px; color: white; }
.task-top { display:flex; justify-content:space-between; align-items:center; gap:8px; }
.title { font-weight:700; }
.icons { display:flex; gap:6px; }
.icon-btn { background:transparent; border:none; color: #cbd5e1; cursor:pointer; }
.icon-btn:hover { color:#fff }
.icon-btn.del { color:#ff7b7b }
.desc { margin-top:8px; color: #e6eef8; font-size:14px; }
.meta { margin-top:10px; color: rgba(230,240,246,0.8); display:flex; gap:8px; font-size:12px; justify-content:space-between; align-items:center; }
.status-badge { display:inline-block; min-width:80px; text-align:center; font-size:0.9rem; border-radius:8px; padding:6px 8px; color:#000; }
.status-rascunho { background: #ffee009a; }
.status-suspenso { background: #ffb74d9a; }
.status-encerrado { background: #ff4741a8; }
</style>
