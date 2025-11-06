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
          <th scope="col">Cliente</th>
          <th scope="col">Criação</th>
          <th scope="col">Vencimento</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in filteredItems" :key="item.id">
          <th class="id-col" scope="row">{{ item.id }}</th>
          <td>{{ item.cliente }}</td>
          <td>{{ item.criacao }}</td>
          <td>{{ item.vencimento }}</td>
          <td class="status-col">
            <span :class="['status-badge', statusClass(item.status)]">
              {{ item.status.charAt(0).toUpperCase() + item.status.slice(1) }}
            </span>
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
      novoContrato: { id: '', cliente: '', criacao: '', vencimento: '', status: 'Ativo' },
    }
  },

  computed: {
    filteredItems() {
      let lista = this.items

      switch (this.filtroDeStatus) {
        case 'ativos':
          lista = lista.filter((item) => item.status === 'Ativo')
          break
        case 'expirados':
          lista = lista.filter((item) => item.status === 'Expirado')
          break
        case 'analise':
          lista = lista.filter((item) => item.status === 'Em Análise')
          break
      }

      if (this.filtroDePesquisa) {
        const busca = this.filtroDePesquisa.toLowerCase()
        lista = lista.filter(
          (item) =>
            item.id.toString().includes(busca) ||
            item.cliente.toLowerCase().includes(busca) ||
            item.status.toLowerCase().includes(busca) ||
            item.criacao.toLowerCase().includes(busca) ||
            item.vencimento.toLowerCase().includes(busca),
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
    statusClass(status) {
      switch (status) {
        case 'Ativo':
          return 'status-ativo'
        case 'Em Análise':
          return 'status-analise'
        case 'Expirado':
          return 'status-expirado'
        default:
          return ''
      }
    },
    salvarContrato(contrato) {
      this.$emit('add-contrato', contrato)
      this.modalAberto = false
      this.novoContrato = { id: '', cliente: '', criacao: '', vencimento: '', status: 'Ativo' }
    },
  },
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');
.main-container {
  padding: 50px;
  border-radius: 20px;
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
.header {
  color: #ffffff8c;
  font-size: larger;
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
.status-col {
  border-bottom-right-radius: 20px;
  border-top-right-radius: 20px;
}

.status-badge {
  display: inline-block;
  min-width: 88px;
  text-align: center;
  font-size: 1.01rem;
  font-weight: 300;
  border-radius: 15px;
  padding: 4px 0;
  letter-spacing: 0.03em;
  box-shadow: 0 2px 8px #0001;
}

.status-ativo {
  background: #64ff41a7;
  color: #000;
}

.status-analise {
  background: #ffee009a;
  color: #000;
}

.status-expirado {
  background: #ff4741a8;
  color: #000;
}

.filtros {
  display: flex;
  justify-content: space-between;
  gap: 10px;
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

@media (max-width: 600px) {
  .main-container {
    overflow: scroll;
  }
}
</style>
