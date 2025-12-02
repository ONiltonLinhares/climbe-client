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
          <tr v-for="item in filteredItems" :key="item.id_contrato">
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
              <button
                class="btn-acao btn-download"
                title="Baixar (placeholder)"
                @click="baixar(item)"
              >
                <i class="bi bi-download"></i>
              </button>

              <button class="btn-acao btn-edit" title="Editar" @click="editar(item)">
                <i class="bi bi-pencil-square"></i>
              </button>

              <div class="popover-container" @click.stop>
                <button
                  class="btn-acao btn-delete"
                  :title="'Excluir ' + displayCodigo(item)"
                  @click="togglePopover(item)"
                >
                  <i class="bi bi-trash"></i>
                </button>

                <div v-if="openPopoverId === item.id_contrato" class="popover">
                  <div class="popover-text">Excluir contrato?</div>
                  <div class="popover-actions">
                    <button class="btn-pop-cancel" @click="closePopover">Cancelar</button>
                    <button class="btn-pop-del" @click="confirmDelete(item)">Excluir</button>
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

export default {
  name: 'TabelaContratos',
  components: { FormPesquisa, FiltroDropdown, ModalNovoContrato },

  props: {
    items: { type: Array, required: true },
  },

  data() {
    return {
      filtroDePesquisa: '',
      filtroDeStatus: '',
      modalAberto: false,
      modalValue: null,
      modalMode: 'create', // 'create' | 'edit'
      openPopoverId: null,
    }
  },

  computed: {
    filteredItems() {
      let lista = (this.items || []).slice()

      // filtrar por status se necessário
      if (this.filtroDeStatus && this.filtroDeStatus !== 'todos') {
        const filtro = String(this.filtroDeStatus).toLowerCase()
        lista = lista.filter((item) => String(item.status || '').toLowerCase() === filtro)
      }

      if (this.filtroDePesquisa) {
        const busca = this.filtroDePesquisa.toLowerCase()
        lista = lista.filter((item) => {
          const codigo = String(item.id_contrato ?? '')
          const empresa = (this.displayEmpresa(item) || '').toLowerCase()
          const proposta = (this.displayProposta(item) || '').toLowerCase()
          const status = String(item.status || '').toLowerCase()
          const data = String(item.data_assinatura || item.createdAt || '').toLowerCase()
          return (
            codigo.includes(busca) ||
            empresa.includes(busca) ||
            proposta.includes(busca) ||
            status.includes(busca) ||
            data.includes(busca)
          )
        })
      }

      // ordenação crescente por id_contrato
      lista.sort((a, b) => (a.id_contrato ?? 0) - (b.id_contrato ?? 0))
      return lista
    },
  },

  methods: {
    handleSearch(search) {
      this.filtroDePesquisa = search
    },
    handleFilter(filter) {
      this.filtroDeStatus = filter
    },

    displayEmpresa(item) {
      return (item.empresa && item.empresa.nome_fantasia) || item.empresa_nome || '—'
    },

    displayProposta(item) {
      return (
        (item.proposta && (item.proposta.titulo || item.proposta.titulo)) ||
        item.proposta_titulo ||
        '—'
      )
    },

    displayCodigo(item) {
      const id = item.id_contrato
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

    statusClass(status) {
      const st = String(status || '').toLowerCase()
      switch (st) {
        case 'ativo':
          return 'status-ativo'
        case 'rascunho':
          return 'status-rascunho'
        case 'suspenso':
          return 'status-suspenso'
        case 'encerrado':
          return 'status-encerrado'
        default:
          return ''
      }
    },

    displayStatus(status) {
      if (!status) return ''
      const s = String(status)
      return s.charAt(0).toUpperCase() + s.slice(1)
    },

        async baixar(item) {
      try {
        if (!item || !item.documento_id) {
          console.warn('[TabelaContratos] item sem documento_id para download:', item)
          return
        }
        console.log('[TabelaContratos] Iniciando download documento_id:', item.documento_id)

        // primeiro tentar obter metadados (para usar o nome)
        let filename = `documento-${item.documento_id}`
        const docMeta = await this.$root.$options?.services
          ? null
          : null // placeholder - não usamos essa forma; chamamos direto o service abaixo

        // chama service para receber blob
        const res = await (await import('@/services/contratosService')).contratosService.downloadDocumentoBlob(item.documento_id)
        if (!res || !res.blob) {
          console.warn('[TabelaContratos] download retornou vazio:', res)
          return
        }

        // preferir nome vindo nos headers; se não houver, tentar buscar metadados
        if (res.filename) filename = res.filename
        else {
          const meta = await (await import('@/services/contratosService')).contratosService.getDocumento(item.documento_id)
          if (meta && meta.nome) filename = meta.nome
        }

        const url = URL.createObjectURL(res.blob)
        const a = document.createElement('a')
        a.href = url
        a.download = filename
        document.body.appendChild(a)
        a.click()
        a.remove()
        // liberar
        setTimeout(() => URL.revokeObjectURL(url), 5000)
        console.log('[TabelaContratos] download iniciado:', filename)
      } catch (e) {
        console.error('[TabelaContratos] erro ao baixar documento:', e)
      }
    },


    editar(item) {
      this.modalValue = item
      this.modalMode = 'edit'
      this.modalAberto = true
    },

    abrirNovo() {
      this.modalValue = {
        proposta_id: null,
        empresa_id: null,
        valor_final: null,
        data_assinatura: null,
        status: 'rascunho',
        observacoes: '',
      }
      this.modalMode = 'create'
      this.modalAberto = true
    },

    fecharModal() {
      this.modalAberto = false
      this.modalValue = null
      this.modalMode = 'create'
      this.openPopoverId = null
    },

    onSaveFromModal(payloadOrSaved) {
      console.log('[TabelaContratos] evento save vindo do modal:', payloadOrSaved)
      // repassar para a view pai para que a store seja atualizada centralmente
      this.$emit('add-contrato', payloadOrSaved)
      this.fecharModal()
    },

    togglePopover(item) {
      const id = item.id_contrato
      if (this.openPopoverId === id) this.openPopoverId = null
      else this.openPopoverId = id
    },

    closePopover() {
      this.openPopoverId = null
    },

    async confirmDelete(item) {
      const id = item.id_contrato
      if (!id) return
      this.closePopover()
      console.log('[TabelaContratos] exclusão solicitada id_contrato:', id)
      this.$emit('delete-contrato', id)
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

.main-container {
  padding: 20px;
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
  min-width: 680px;
  color: white;
}
.header {
  color: #ffffff8c;
  font-size: larger;
}
th,
td {
  padding: 10px;
  text-align: left;
}

/* hover acende a linha inteira */
tbody tr:hover {
  background: #caced3;
  color: black;
}

/* arredondar bordas nas extremidades da tabela */
.id-col {
  border-bottom-left-radius: 10px;
  border-top-left-radius: 10px;
}
.acoes-col {
  border-bottom-right-radius: 10px;
  border-top-right-radius: 10px;
}

/* badges */
.status-badge {
  display: inline-block;
  min-width: 100px;
  text-align: center;
  font-size: 1rem;
  font-weight: 400;
  border-radius: 12px;
  padding: 6px 8px;
  letter-spacing: 0.03em;
  box-shadow: 0 2px 8px #0001;
  color: #000;
}
.status-ativo {
  background: #64ff41a7;
}
.status-rascunho {
  background: #ffee009a;
}
.status-suspenso {
  background: #ffb74d9a;
}
.status-encerrado {
  background: #ff4741a8;
}

/* ações */
.btn-acao {
  background: transparent;
  border: none;
  cursor: pointer;
  margin-right: 8px;
  font-size: 1.05rem;
}
.btn-download {
  color: #16a34a;
}
.btn-edit {
  color: #0ea5e9;
}
.btn-delete {
  color: #dc2626;
}

/* popover */
.popover-container {
  display: inline-block;
  position: relative;
}
.popover {
  position: fixed;
  width: 180px;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 8px;
  z-index: 9999;
  box-shadow: 0 6px 18px rgba(2, 6, 23, 0.45);
  color: white;
}
.popover-text {
  margin-bottom: 8px;
}
.popover-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
.btn-pop-cancel {
  background: #475569;
  color: #fff;
  border: none;
  padding: 6px 10px;
  border-radius: 6px;
}
.btn-pop-del {
  background: #dc2626;
  color: #fff;
  border: none;
  padding: 6px 10px;
  border-radius: 6px;
}

/* add button */
.btn-add-contrato {
  position: fixed;
  right: 24px;
  bottom: 20px;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #14bfa4;
  color: #11343e;
  border: none;
  font-size: 1.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 14px rgba(29, 233, 182, 0.22);
}

@media (max-width: 600px) {
  .main-container {
    overflow: auto;
  }
  .filtros {
    flex-direction: column;
    align-items: center;
    width: 100%;
  }
}
</style>
