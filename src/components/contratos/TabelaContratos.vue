<template>
  <div>
    <div class="filtros">
      <FormPesquisa @search="handleSearch" />
      <FiltroDropdown @filter="handleFilter" />
    </div>

    <div class="container-fluid main-container">
      <table class="tabela">
        <thead class="header">
          <tr>
            <th scope="col">Código</th>
            <th scope="col">Empresa</th>
            <th scope="col">Proposta</th>
            <th scope="col">Criação</th>
            <th scope="col">Status</th>
            <th scope="col">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in filteredItems" :key="item.id_contrato || item.id">
            <th class="id-col" scope="row">{{ displayCodigo(item) }}</th>
            <td>{{ displayEmpresa(item) }}</td>
            <td>{{ displayProposta(item) }}</td>
            <td>{{ formatDisplayDate(item.data_assinatura || item.createdAt) }}</td>
            <td>
              <span :class="['status-badge', statusClass(item.status)]">
                {{ displayStatus(item.status) }}
              </span>
            </td>

            <td class="acoes-col">

              <button class="btn-acao btn-download" title="Baixar (placeholder)" @click="baixar(item)">
                <i class="bi bi-download"></i>
              </button>


              <button class="btn-acao btn-edit" title="Editar" @click="editar(item)">
                <i class="bi bi-pencil-square"></i>
              </button>

              <div class="btn-acao btn-delete-wrapper" @click.stop="">
                <button class="btn-acao btn-delete" title="Excluir" @click="togglePopover(item)">
                  <i class="bi bi-trash"></i>
                </button>

                <div v-if="showPopoverFor === itemId(item)" class="popover-delete">
                  <div class="popover-content">
                    <p>Excluir contrato?</p>
                    <div class="popover-actions">
                      <button @click="hidePopover" class="btn-cancel-pop">Cancelar</button>
                      <button @click="confirmDelete(item)" class="btn-confirm-pop">Excluir</button>
                    </div>
                  </div>
                </div>
              </div>

            </td>
          </tr>
        </tbody>
      </table>

      <button class="btn-add-contrato" title="Novo Contrato" @click="abrirNovo">
        <i class="bi bi-plus"></i>
      </button>
    </div>

    <ModalNovoContrato
      v-if="modalAberto"
      :value="modalValue"
      :mode="modalMode"
      @close="fecharModal"
      @save="onSaveFromModal"
    />
  </div>
</template>

<script>
import FormPesquisa from '@/components/contratos/FormPesquisa.vue'
import FiltroDropdown from './FiltroDropdown.vue'
import ModalNovoContrato from '@/components/contratos/ModalNovoContrato.vue'
import { useContratoStore } from '@/stores/contratoStore'

export default {
  name: 'TabelaContratos',
  components: { FormPesquisa, FiltroDropdown, ModalNovoContrato },

  props: {
    items: { type: Array, required: false, default: () => [] },
  },

  data() {
    const store = useContratoStore()
    return {
      store,
      filtroDePesquisa: '',
      filtroDeStatus: '',
      modalAberto: false,
      modalMode: 'create',
      modalValue: {},
      showPopoverFor: null
    }
  },

  computed: {
    allItems() {
      return (this.store.contratos && this.store.contratos.length) ? this.store.contratos : (this.items || [])
    },

    filteredItems() {
      let lista = this.allItems.slice()

      if (this.filtroDeStatus && this.filtroDeStatus !== 'todos') {
        lista = lista.filter(item => String(item.status || '').toLowerCase() === String(this.filtroDeStatus).toLowerCase())
      }

      if (this.filtroDePesquisa) {
        const busca = this.filtroDePesquisa.toLowerCase()
        lista = lista.filter((item) => {
          const cliente = this.displayEmpresa(item).toLowerCase()
          const codigo = String(item.id_contrato ?? item.id ?? '').toLowerCase()
          const status = String(item.status || '').toLowerCase()
          const proposta = this.displayProposta(item).toLowerCase()
          const data = String(item.data_assinatura || item.createdAt || '').toLowerCase()
          return (
            cliente.includes(busca) ||
            codigo.includes(busca) ||
            status.includes(busca) ||
            proposta.includes(busca) ||
            data.includes(busca)
          )
        })
      }

      lista.sort((a, b) => (Number(a.id_contrato ?? a.id) - Number(b.id_contrato ?? b.id)))
      return lista
    }
  },

  methods: {
    handleSearch(search) {
      this.filtroDePesquisa = search
    },
    handleFilter(filter) {
      this.filtroDeStatus = filter
    },
    statusClass(status) {
      const st = String(status || '').toLowerCase()
      switch (st) {
        case 'ativo': return 'status-ativo'
        case 'rascunho': return 'status-rascunho'
        case 'suspenso': return 'status-suspenso'
        case 'encerrado': return 'status-encerrado'
        default: return ''
      }
    },
    displayStatus(status) {
      if (!status) return ''
      const s = String(status)
      return s.charAt(0).toUpperCase() + s.slice(1)
    },
    displayEmpresa(item) {
      if (item.empresa && item.empresa.nome_fantasia) return item.empresa.nome_fantasia
      if (item.empresa_id) return String(item.empresa_id)
      return '—'
    },
    displayProposta(item) {
      if (item.proposta && item.proposta.titulo) return item.proposta.titulo
      if (item.proposta_id) return String(item.proposta_id)
      return '—'
    },
    displayCodigo(item) {
      const id = item.id_contrato ?? item.id
      return id ? String(id).padStart(3, '0') : '—'
    },
    formatDisplayDate(iso) {
      if (!iso) return '—'
      const d = new Date(iso)
      if (isNaN(d.getTime())) return '—'
      const dd = String(d.getDate()).padStart(2, '0')
      const mm = String(d.getMonth() + 1).padStart(2, '0')
      const yyyy = d.getFullYear()
      return `${dd}/${mm}/${yyyy}`
    },

    baixar(item) {
      console.log('[TabelaContratos] Download placeholder clicado para:', item)
    },

    editar(item) {
      console.log('[TabelaContratos] Editar clicado:', item)
      this.modalMode = 'edit'
      this.modalValue = item
      this.modalAberto = true
    },

    abrirNovo() {
      this.modalMode = 'create'
      this.modalValue = {
        proposta_id: null,
        empresa_id: null,
        valor_final: null,
        data_assinatura: null,
        status: 'rascunho',
        observacoes: ''
      }
      this.modalAberto = true
    },

    fecharModal() {
      this.modalAberto = false
      this.modalValue = {}
      this.showPopoverFor = null
    },

    onSaveFromModal(saved) {
      console.log('[TabelaContratos] onSaveFromModal recebido:', saved)
      this.$emit('refresh')
    },

    itemId(item) {
      return Number(item.id_contrato ?? item.id)
    },
    togglePopover(item) {
      const id = this.itemId(item)
      if (this.showPopoverFor === id) this.showPopoverFor = null
      else this.showPopoverFor = id
    },
    hidePopover() {
      this.showPopoverFor = null
    },
    async confirmDelete(item) {
      const id = this.itemId(item)
      console.log('[TabelaContratos] Confirm delete id=', id)
      const ok = await this.store.removerContrato(id)
      if (ok) {
        console.log('[TabelaContratos] delete OK id=', id)
        this.hidePopover()
      } else {
        console.warn('[TabelaContratos] delete falhou id=', id)
      }
    }
  },

  mounted() {
    if (!this.store.contratos || this.store.contratos.length === 0) {
      this.store.listarContratos()
    }
    if (!this.store.empresas || this.store.empresas.length === 0) {
      this.store.listarEmpresas()
    }
    if (!this.store.propostas || this.store.propostas.length === 0) {
      this.store.listarPropostas()
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');
.main-container {
  padding: 28px;
  border-radius: 12px;
  width: 85vw;
  overflow: hidden;
  background-color: #1e293b4a;
  border: solid 0.2px #475569;
  font-family: 'Poppins', sans-serif;
}
table {
  width: 100%;
  border-collapse: collapse;
  min-width: 600px;
  color: white;
}
.header { color: #ffffff8c; font-size: larger; }
th, td { padding: 10px; text-align: left; }
tbody tr:hover {
  background: #caced3;
  color: black;
  border-radius: 8px;
}

.id-col { border-bottom-left-radius: 8px; border-top-left-radius: 8px; }
.acoes-col { border-bottom-right-radius: 8px; border-top-right-radius: 8px; display:flex; align-items:center; gap:6px; }
.status-badge { display:inline-block; min-width:88px; text-align:center; font-size:1.01rem; font-weight:300; border-radius:15px; padding:4px 0; letter-spacing:0.03em; box-shadow:0 2px 8px #0001; color:#000 !important; }
.status-ativo { background:#64ff41a7; }
.status-rascunho { background:#ffee009a; }
.status-suspenso { background:#ffb74d9a; }
.status-encerrado { background:#ff4741a8; }


.filtros {
  display: flex;
  justify-content: center;
  gap: 12px;
  align-items: center;
  width: 100%;
  margin-bottom: 12px;
}


.btn-acao { background: transparent; border: none; cursor: pointer; font-size: 1.05rem; padding: 6px; border-radius: 6px; }
.btn-download { color: #16a34a; }
.btn-edit { color: #0ea5e9; }
.btn-delete { color: #ef4444; }

/* Delete popover */
.btn-delete-wrapper { position: relative; display:inline-block; }
.popover-delete { position: absolute; right: 0; top: 36px; background: #0b1220; border: 1px solid #2b3340; padding: 8px; border-radius: 8px; z-index: 80; min-width: 160px; }
.popover-content p { margin: 0 0 8px 0; color: #fff; font-size: 0.95rem; }
.popover-actions { display:flex; justify-content:flex-end; gap:8px; }
.btn-cancel-pop { background:#64748b; border:none; color:white; padding:6px 10px; border-radius:6px; }
.btn-confirm-pop { background:#ef4444; border:none; color:white; padding:6px 10px; border-radius:6px; }


.btn-add-contrato {
  position: fixed;
  right: 24px;
  bottom: 20px;
  width: 49px;
  height: 49px;
  border-radius: 50%;
  background: #14bfa4;
  color: #11343e;
  border: none;
  font-size: 1.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 14px 0 rgba(29, 233, 182, 0.22);
  transition: background 0.18s;
  z-index: 2;
}
.btn-add-contrato:hover { background:#1de9b6; }

@media (max-width:600px){
  .main-container { overflow: auto; }
  .filtros { flex-direction: column; align-items: center; }
}
</style>
