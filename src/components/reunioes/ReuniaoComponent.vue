<!-- src/components/reunioes/ReuniaoComponent.vue -->
<template>
  <div class="main-container">
    <div class="grid-reunioes">
      <div
        v-for="item in reunioes"
        :key="item.id"
        class="grid-item"
      >
        <div class="card-reuniao">
          <div class="card-header" @click="toggle(item.id)">
            <div>
              <strong>{{ formatData(item.data_iso) }}</strong>
              — {{ item.pauta }}
            </div>
            <span>
              <i :class="opened[item.id] ? 'bi bi-chevron-up' : 'bi bi-chevron-down'"></i>
            </span>
          </div>

          <div v-if="opened[item.id]" class="card-body">
            <p><strong>Pauta:</strong> {{ item.pauta }}</p>
            <p><strong>Tipo:</strong> {{ item.tipo }}</p>
            <p><strong>Status:</strong> {{ item.status }}</p>
            <p><strong>Descrição:</strong> {{ item.descricao || '—' }}</p>

            <div class="acoes-card">
              <button class="btn-relatorio"> <i class="bi bi-upload"></i> Enviar relatório </button>
              <button class="btn-download"> <i class="bi bi-download"></i> Download </button>
              <button class="btn-edit" @click.stop="$emit('editar', item)"> <i class="bi bi-pencil"></i> Editar </button>
              <button class="btn-delete" @click.stop="$emit('excluir', item.id)"> <i class="bi bi-trash"></i> Excluir </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- pequeno fallback se array vazio -->
    <div v-if="!reunioes || reunioes.length === 0" class="vazio">
      Nenhuma reunião encontrada.
    </div>
  </div>
</template>

<script>
export default {
  name: "ReuniaoComponent",
  props: {
    reunioes: { type: Array, default: () => [] }
  },
  data() {
    return {
      opened: {}
    }
  },
  methods: {
    toggle(id) {
      this.$set ? this.$set(this.opened, id, !this.opened[id]) : (this.opened = { ...this.opened, [id]: !this.opened[id] })
    },
    formatData(iso) {
      if (!iso) return '—'
      const d = new Date(iso)
      if (isNaN(d.getTime())) return '—'
      return d.toLocaleDateString('pt-BR')
    }
  }
}
</script>

<style scoped>
.main-container {
  width: 85vw;
  margin: 0 auto;
}

/* Grid duas colunas, cai para 1 coluna em telas menores */
.grid-reunioes {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

/* garante que cada item ocupe 100% do grid cell */
.grid-item {
  width: 100%;
}

/* Mantive os estilos visuais aproximados dos seus cards anteriores */
.card-reuniao {
  background: #1e293b;
  border: 1px solid #475569;
  border-radius: 12px;
  color: white;
  box-shadow: 0 2px 6px #0004;
  overflow: hidden;
}

.card-header {
  padding: 14px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(180deg, rgba(255,255,255,0.02), transparent);
}

.card-header:hover {
  background: #293547;
}

.card-body {
  padding: 14px;
  border-top: 1px solid #384454;
}

.acoes-card {
  margin-top: 12px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.btn-relatorio,
.btn-download,
.btn-edit,
.btn-delete {
  background: #14bfa4;
  border: none;
  padding: 6px 10px;
  border-radius: 8px;
  color: #11343e;
  cursor: pointer;
  font-size: 0.9rem;
}

.btn-download { background: #64748b; color: #fff; }
.btn-edit { background: #0ea5e9; color: #fff; }
.btn-delete { background: #dc2626; color: #fff; }

/* mensagem vazio */
.vazio {
  margin-top: 16px;
  color: #9ca3af;
}

/* responsividade */
@media (max-width: 900px) {
  .grid-reunioes {
    grid-template-columns: 1fr;
  }
}
</style>
