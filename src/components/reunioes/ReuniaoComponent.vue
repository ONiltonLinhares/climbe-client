<template>
  <div class="main-container">
    <div class="grid-reunioes">
      <div v-for="item in reunioes" :key="item.id" class="grid-item">
        <div class="card-reuniao">
          <div class="card-top">
            <div class="title">{{ item.pauta }}</div>
            <div class="badges">
              <span class="badge tipo">{{ item.tipo }}</span>
              <span :class="['badge status', statusClass(item.status)]">{{
                displayStatus(item.status)
              }}</span>
            </div>
          </div>

          <div class="card-header" @click="toggle(item.id)">
            <div class="meta">
              <div class="hora">{{ formatHora(item.data_iso) }}</div>
              <div class="cliente">{{ item.cliente }}</div>
            </div>
            <span class="chev">
              <i :class="opened[item.id] ? 'bi bi-chevron-up' : 'bi bi-chevron-down'"></i>
            </span>
          </div>

          <div v-if="opened[item.id]" class="card-body">
            <p><strong>Pauta:</strong> {{ item.pauta }}</p>
            <p><strong>Tipo:</strong> {{ item.tipo }}</p>
            <p><strong>Status:</strong> {{ displayStatus(item.status) }}</p>
            <p><strong>Descrição:</strong> {{ item.descricao || '—' }}</p>

            <div class="acoes-card">
              <button class="btn-relatorio" @click.stop="onUpload(item)">
                <i class="bi bi-upload"></i> Enviar relatório
              </button>

              <button class="btn-download" @click.stop="onDownload(item)">
                <i class="bi bi-download"></i> Download
              </button>

              <button class="btn-edit" @click.stop="$emit('editar', item)">
                <i class="bi bi-pencil"></i> Editar
              </button>

              <div class="popover-container" @click.stop>
                <button class="btn-delete" @click.stop="togglePopover(item.id, $event)">
                  <i class="bi bi-trash"></i> Excluir
                </button>
              </div>
            </div>
          </div>
        </div>

        <Teleport to="body">
          <div
            v-if="openPopoverId === item.id"
            class="popover popover-fixed"
            :style="popoverPosition"
          >
            <div class="popover-text">Excluir reunião?</div>
            <div class="popover-actions">
              <button class="btn-pop-cancel" @click="closePopover">Cancelar</button>
              <button class="btn-pop-del" @click="confirmDelete(item.id)">Excluir</button>
            </div>
          </div>
        </Teleport>
      </div>
    </div>

    <div v-if="!reunioes || reunioes.length === 0" class="vazio">Nenhuma reunião encontrada.</div>
  </div>
</template>

<script>
export default {
  name: 'ReuniaoComponent',
  props: {
    reunioes: { type: Array, default: () => [] },
  },
  data() {
    return {
      opened: {},
      openPopoverId: null,
      popoverPosition: { top: '0px', left: '0px' },
    }
  },
  methods: {
    toggle(id) {
      this.$set
        ? this.$set(this.opened, id, !this.opened[id])
        : (this.opened = { ...this.opened, [id]: !this.opened[id] })
    },
    formatData(iso) {
      if (!iso) return '—'
      const d = new Date(iso)
      if (isNaN(d.getTime())) return '—'
      const dd = String(d.getDate()).padStart(2, '0')
      const mm = String(d.getMonth() + 1).padStart(2, '0')
      const yyyy = d.getFullYear()
      return `${dd}/${mm}/${yyyy}`
    },
    formatHora(iso) {
      if (!iso) return '--:--'
      const d = new Date(iso)
      if (isNaN(d.getTime())) return '--:--'
      const hh = String(d.getHours()).padStart(2, '0')
      const mm = String(d.getMinutes()).padStart(2, '0')
      return `${hh}:${mm} • ${this.formatData(iso)}`
    },
    statusClass(status) {
      const s = (status || '').toLowerCase()
      if (s.includes('agendada')) return 's-agendada'
      if (s.includes('pend')) return 's-pendente'
      if (s.includes('concluida') || s.includes('concl')) return 's-concluida'
      if (s.includes('cancelada') || s.includes('cancel')) return 's-cancelada'
      return 's-default'
    },
    displayStatus(status) {
      if (!status) return ''
      const s = String(status)
      return s.charAt(0).toUpperCase() + s.slice(1)
    },
    togglePopover(id, event) {
      if (this.openPopoverId === id) {
        this.openPopoverId = null
        return
      }
      const rect = (event.currentTarget || event.target).getBoundingClientRect()
      const width = 180 // largura do popover em px
      let left = rect.right - width + window.scrollX
      if (left < 8) left = 8 + window.scrollX
      let top = rect.bottom + 8 + window.scrollY
      const maxBottom = window.innerHeight - 80
      if (top > maxBottom) top = rect.top - 8 - 60 + window.scrollY

      this.popoverPosition = {
        top: `${top}px`,
        left: `${left}px`,
      }
      this.openPopoverId = id
    },
    closePopover() {
      this.openPopoverId = null
    },
    confirmDelete(id) {
      this.closePopover()
      this.$emit('excluir', id)
    },
    onUpload(item) {
      this.$emit('upload', item)
    },
    onDownload(item) {
      this.$emit('download', item)
    },
  },
}
</script>

<style scoped>
.main-container {
  padding: 20px;
  border-radius: 12px;
  width: 85vw;
  overflow: hidden;
  background-color: #1e293b4a;
  font-family: 'Poppins', sans-serif;
}

.grid-reunioes {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
}
.grid-item {
  width: 100%;
}
.card-reuniao {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  color: white;
  box-shadow: 0 6px 18px rgba(2, 6, 23, 0.2);
  display: flex;
  flex-direction: column;
}
.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 14px 6px 14px;
}
.title {
  font-weight: 700;
  font-size: 1rem;
  max-width: 70%;
}
.badges {
  display: flex;
  gap: 8px;
  align-items: center;
}
.badge {
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: capitalize;
}
.badge.tipo {
  background: rgba(255, 255, 255, 0.02);
  color: #cbd5e1;
  border: 1px solid rgba(255, 255, 255, 0.02);
}
.badge.status {
  color: #07121a;
}
.s-agendada {
  background: #14bfa4;
  color: #082725;
}
.s-pendente {
  background: #f59e0b;
  color: #3b2300;
}
.s-concluida {
  background: #60a5fa;
  color: #05233a;
}
.s-cancelada {
  background: #ef4444;
  color: #3f0c0c;
}
.s-default {
  background: rgba(255, 255, 255, 0.04);
  color: #fff;
}
.card-header {
  padding: 8px 14px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid rgba(255, 255, 255, 0.02);
}
.card-header .meta {
  display: flex;
  gap: 12px;
  align-items: center;
}
.hora {
  color: #9ca3af;
  font-size: 0.9rem;
}
.cliente {
  color: #cbd5e1;
  font-size: 0.9rem;
}
.card-body {
  padding: 12px 14px 16px 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.02);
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
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.04);
  padding: 6px 10px;
  border-radius: 8px;
  color: #e6eef6;
  cursor: pointer;
  font-size: 0.9rem;
}
.btn-relatorio {
  border-color: rgba(20, 191, 164, 0.18);
  color: #baeede;
}
.btn-download {
  border-color: rgba(100, 116, 139, 0.6);
  color: #cfe3ff;
}
.btn-edit {
  border-color: rgba(14, 165, 233, 0.6);
  color: #bfe9ff;
}
.btn-delete {
  border-color: rgba(220, 38, 38, 0.6);
  color: #fecaca;
}
.popover-container {
  display: inline-block;
  position: relative;
}
/* popover rendered via teleport */
.popover-fixed {
  position: fixed;
  width: 180px;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 8px;
  z-index: 9999;
  box-shadow: 0 6px 18px rgba(2, 6, 23, 0.45);
}
.popover-text {
  margin-bottom: 8px;
  color: #cbd5e1;
}
.popover-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
.btn-pop-cancel {
  background: #334155;
  color: #fff;
  border: none;
  padding: 6px 10px;
  border-radius: 6px;
}
.btn-pop-del {
  background: #ef4444;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 6px;
}
.vazio {
  margin-top: 16px;
  color: #9ca3af;
}
@media (max-width: 900px) {
  .grid-reunioes {
    grid-template-columns: 1fr;
  }
}
</style>
