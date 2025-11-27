<template>
  <div class="container gradient-bg">
    <NavBar />
    <h2 class="text-white col-12">Reuniões</h2>
    <div class="top-area">
      <div class="actions-top">
        <div class="search-and-filters">
          <ReuniaoFormPesquisa @search="onSearch" />
          <ReuniaoFiltroDropdown @filter="onFilter" />
          <div class="toggle-view">
            <button
              :class="['btn-toggle', viewMode === 'cards' ? 'active' : '']"
              @click="viewMode = 'cards'"
            >
              Cards
            </button>
            <button
              :class="['btn-toggle', viewMode === 'list' ? 'active' : '']"
              @click="viewMode = 'list'"
            >
              Lista
            </button>
          </div>
          <button class="btn-agendar" @click="abrirModal">Agendar Reunião</button>
        </div>
      </div>
    </div>

    <div v-if="viewMode === 'cards'">
      <ReuniaoComponent
        :reunioes="reunioesFiltradas"
        @editar="onEditar"
        @excluir="onExcluir"
        @upload="onUpload"
        @download="onDownload"
      />
    </div>

    <div v-else class="list-view">
      <table class="table-list">
        <thead>
          <tr>
            <th>Data / Hora</th>
            <th>Pauta</th>
            <th>Cliente</th>
            <th>Tipo</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in reunioesFiltradas" :key="r.id">
            <td>{{ formatHora(r.data_iso) }}</td>
            <td>{{ r.pauta }}</td>
            <td>{{ r.cliente }}</td>
            <td>{{ r.tipo }}</td>
            <td>
              <span :class="['status-badge', statusClass(r.status)]">{{
                displayStatus(r.status)
              }}</span>
            </td>
            <td>
              <button class="mini" @click="onEditar(r)">Editar</button>
              <button class="mini danger" @click="confirmDeleteList(r.id)">Excluir</button>
              <button class="mini" @click="onDownload(r)">Download</button>
              <button class="mini" @click="onUpload(r)">Upload</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <input ref="fileInput" type="file" style="display: none" @change="handleFileChange" />

    <ModalReuniao
      v-if="modalAberto"
      :reuniao="reuniaoSelecionada"
      @fechar="fecharModal"
      @salvar="handleSalvar"
    />
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import ReuniaoComponent from '@/components/reunioes/ReuniaoComponent.vue'
import ModalReuniao from '@/components/reunioes/ModalReuniao.vue'
import ReuniaoFiltroDropdown from '@/components/reunioes/ReuniaoFiltroDropdown.vue'
import ReuniaoFormPesquisa from '@/components/reunioes/ReuniaoFormPesquisa.vue'
import { useReuniaoStore } from '@/stores/reuniaoStore'

export default {
  name: 'ReuniaoView',
  components: {
    NavBar,
    ReuniaoComponent,
    ModalReuniao,
    ReuniaoFiltroDropdown,
    ReuniaoFormPesquisa,
  },
  data() {
    return {
      busca: '',
      filtroStatus: 'todos',
      modalAberto: false,
      reuniaoSelecionada: null,
      viewMode: 'cards',
      uploadTarget: null,
    }
  },
  computed: {
    store() {
      return useReuniaoStore()
    },
    reunioesFiltradas() {
      const termo = (this.busca || '').toLowerCase().trim()
      const filtro = (this.filtroStatus || '').toLowerCase()
      let lista = (this.store.reunioes || []).slice()
      if (filtro && filtro !== 'todos') {
        lista = lista.filter((r) => String(r.status || '').toLowerCase() === filtro)
      }
      if (termo) {
        lista = lista.filter((r) => {
          const texto =
            `${r.pauta} ${r.tipo} ${r.cliente} ${this.formatData(r.data_iso)}`.toLowerCase()
          return texto.includes(termo)
        })
      }
      lista.sort((a, b) => {
        const da = new Date(a.data_iso).getTime() || 0
        const db = new Date(b.data_iso).getTime() || 0
        return da - db
      })
      return lista
    },
  },
  async created() {
    await this.store.fetchReunioes()
  },
  methods: {
    formatData(iso) {
      if (!iso) return ''
      const d = new Date(iso)
      if (isNaN(d.getTime())) return ''
      const dd = String(d.getDate()).padStart(2, '0')
      const mm = String(d.getMonth() + 1).padStart(2, '0')
      const yyyy = d.getFullYear()
      return `${dd}/${mm}/${yyyy}`
    },
    formatHora(iso) {
      if (!iso) return ''
      const d = new Date(iso)
      if (isNaN(d.getTime())) return ''
      const hh = String(d.getHours()).padStart(2, '0')
      const mm = String(d.getMinutes()).padStart(2, '0')
      return `${hh}:${mm} • ${this.formatData(iso)}`
    },
    onSearch(value) {
      this.busca = value
    },
    onFilter(value) {
      this.filtroStatus = value || 'todos'
    },
    abrirModal() {
      this.reuniaoSelecionada = null
      this.modalAberto = true
    },
    fecharModal() {
      this.modalAberto = false
      this.reuniaoSelecionada = null
    },
    onEditar(item) {
      this.reuniaoSelecionada = item
      this.modalAberto = true
    },
    async handleSalvar(payload) {
      // proteções finais: não criar com status cancelada
      if (!payload) return
      if (!payload.id && String(payload.status || '').toLowerCase() === 'cancelada') {
        // não cria; apenas alerta localmente
        alert(
          'Não é permitido criar uma reunião com status "Cancelada". Altere o status para agendada ou concluid a após criação.',
        )
        return
      }

      // valida data não anterior (proteção dupla)
      try {
        const selected = new Date(payload.data_iso)
        const today = new Date()
        selected.setHours(0, 0, 0, 0)
        today.setHours(0, 0, 0, 0)
        if (selected < today) {
          alert('Data não pode ser anterior ao dia atual.')
          return
        }
      } catch (e) {
        // ignore parse error; modal já valida
        console.log(e)
      }

      if (payload.id) {
        await this.store.atualizarReuniao(payload.id, payload)
      } else {
        await this.store.adicionarReuniao(payload)
      }
      this.fecharModal()
    },
    async onExcluir(id) {
      // confirmado no componente via popover
      await this.store.removerReuniao(id)
    },
    confirmDeleteList(id) {
      if (!confirm('Deseja realmente excluir esta reunião?')) return
      this.onExcluir(id)
    },
    onUpload(item) {
      this.uploadTarget = item
      this.$refs.fileInput.click()
    },
    handleFileChange(e) {
      const file = e.target.files && e.target.files[0]
      if (!file) return
      alert(`Arquivo selecionado: ${file.name} — (upload não implementado)`)
      e.target.value = ''
      this.uploadTarget = null
    },
    onDownload(item) {
      const content = `Relatório da reunião: ${item.pauta}\nData: ${item.data_iso}\nDescrição: ${item.descricao || ''}`
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      const safeName = (item.pauta || 'relatorio').replace(/\s+/g, '_').toLowerCase()
      a.download = `${safeName}.txt`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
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
  },
}
</script>

<style scoped>
.container {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  gap: 20px;
  min-width: 100vw;
  overflow-x: hidden;
}
.top-area {
  width: 100vw;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.title {
  color: #e6f0f6;
  margin: 0;
  font-size: 1.6rem;
  text-align: left;
}
.actions-top {
  display: flex;
  justify-content: center;
  align-items: center;
}
.search-and-filters {
  display: flex;
  gap: 12px;
  align-items: center;
}
.toggle-view {
  display: flex;
  gap: 6px;
}
.btn-toggle {
  background: transparent;
  border: 1px solid #334155;
  color: #cbd5e1;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
}
.btn-toggle.active {
  background: #0b1220;
  border-color: #3b82f6;
  color: #fff;
}
.right-controls {
  display: flex;
  gap: 12px;
  align-items: center;
}
.btn-agendar {
  background: #14bfa4;
  border: none;
  color: #11343e;
  padding: 10px 14px;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(20, 191, 164, 0.12);
}
.list-view {
  width: 85vw;
  max-width: 1200px;
}
.table-list {
  width: 100%;
  border-collapse: collapse;
  background: #1e293b;
  color: #e6eef8;
  border-radius: 8px;
  overflow: hidden;
}
.table-list thead {
  background: rgba(255, 255, 255, 0.02);
}
.table-list th,
.table-list td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.02);
}
.status-badge {
  padding: 6px 8px;
  border-radius: 999px;
  color: white;
  font-weight: 600;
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
.mini {
  background: transparent;
  border: 1px solid #334155;
  color: #cbd5e1;
  padding: 6px 8px;
  border-radius: 6px;
  cursor: pointer;
  margin-right: 6px;
}
.mini.danger {
  border-color: rgba(220, 38, 38, 0.6);
  color: #fecaca;
}
@media (max-width: 900px) {
  .search-and-filters {
    flex-direction: column;
    width: 100%;
  }
  .right-controls {
    width: 100%;
    justify-content: center;
  }
  .top-area {
    width: 94vw;
  }
}
</style>
