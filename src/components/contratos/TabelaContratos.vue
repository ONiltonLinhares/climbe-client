<template>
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
          <th scope="col">Data Assinatura</th>
          <th scope="col">Status</th>
          <th scope="col">Ações</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="item in filteredItems" :key="item.id">
          <td class="id-col">{{ item.id }}</td>
          <td>{{ item.empresaNome }}</td>
          <td>{{ item.propostaNome }}</td>
          <td>{{ item.data_assinatura }}</td>
          <td>
            <span :class="['status-badge', statusClass(item.status)]">
              {{ formatarStatus(item.status) }}
            </span>
          </td>
          <td class="acao-col">
            <button class="btn-acao" title="Baixar contrato" @click="baixarContrato(item)">
              <i class="bi bi-download"></i>
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <button class="btn-add-contrato" title="Novo Contrato" @click="modalAberto = true">
      <i class="bi bi-plus"></i>
    </button>
  </div>

  <ModalNovoContrato
    v-if="modalAberto"
    :value="novoContrato"
    @close="modalAberto = false"
    @save="salvarContrato"
  />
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
      novoContrato: {
        id: '',
        empresaNome: '',
        propostaNome: '',
        data_assinatura: '',
        status: 'rascunho',
      },
    }
  },

  computed: {
    filteredItems() {
      let lista = this.items

      if (this.filtroDeStatus && this.filtroDeStatus !== 'todos') {
        lista = lista.filter(
          (item) => item.status && item.status.toLowerCase() === this.filtroDeStatus.toLowerCase(),
        )
      }

      if (this.filtroDePesquisa) {
        const busca = this.filtroDePesquisa.toLowerCase()
        lista = lista.filter(
          (item) =>
            item.id.toString().includes(busca) ||
            item.empresaNome?.toLowerCase().includes(busca) ||
            item.propostaNome?.toLowerCase().includes(busca) ||
            item.status?.toLowerCase().includes(busca),
        )
      }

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
    formatarStatus(status) {
      if (!status) return ''
      return status.charAt(0).toUpperCase() + status.slice(1)
    },
    statusClass(status) {
      switch (status?.toLowerCase()) {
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
    salvarContrato(contrato) {
      // garante que o nome apareça na tabela
      if (!contrato.empresaNome) contrato.empresaNome = 'Empresa Mock'
      if (!contrato.propostaNome) contrato.propostaNome = 'Proposta Mock'
      this.$emit('add-contrato', contrato)
      this.modalAberto = false
      this.novoContrato = {
        id: '',
        empresaNome: '',
        propostaNome: '',
        data_assinatura: '',
        status: 'rascunho',
      }
    },
    baixarContrato(item) {
      console.log('[TabelaContratos] → Baixar contrato clicado:', item)
      // ainda não implementado no backend
    },
  },
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');

.filtros {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  width: 100%;
  max-width: 1100px;
}

.main-container {
  padding: 40px;
  border-radius: 20px;
  width: 85vw;
  background-color: #1e293b4a;
  border: solid 0.2px #475569;
  font-family: 'Poppins', sans-serif;
  color: white;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  color: white;
}

th,
td {
  padding: 10px;
  text-align: left;
}

tbody tr:hover {
  background: #caced3;
  color: black;
  border-radius: 20px;
}

.id-col {
  border-bottom-left-radius: 20px;
  border-top-left-radius: 20px;
}

.status-badge {
  display: inline-block;
  min-width: 90px;
  text-align: center;
  font-size: 1rem;
  font-weight: 500;
  border-radius: 15px;
  padding: 4px 0;
  letter-spacing: 0.03em;
  box-shadow: 0 2px 8px #0001;
  color: black;
}

.status-ativo {
  background: #64ff41a7;
}
.status-rascunho {
  background: #ffee009a;
}
.status-suspenso {
  background: #5cc1ffb0;
}
.status-encerrado {
  background: #ff4741a8;
}

.acao-col {
  border-bottom-right-radius: 20px;
  border-top-right-radius: 20px;
}

.btn-acao {
  background: transparent;
  border: none;
  cursor: pointer;
  color: white;
  font-size: 1.2rem;
  transition: color 0.2s;
}
.btn-acao:hover {
  color: #1de9b6;
}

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

.btn-add-contrato:hover {
  background: #1de9b6;
}
</style>
