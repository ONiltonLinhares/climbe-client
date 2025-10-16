<template>
  <FormPesquisa @search="handleSearch" />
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
  </div>
</template>

<script>
import FormPesquisa from '@/components/contratos/FormPesquisa.vue'
import { ref } from 'vue'
const filtroDePesquisa = ref('')
export default {
  name: 'TabelaContratos',
  components: {
    FormPesquisa,
  },

  props: {
    items: {
      type: Array,
      required: true,
    },

  },
  computed: {
    filteredItems() {
      if (filtroDePesquisa.value != '') {
        return this.items.filter(
          (item) =>
            item.id.toString().includes(filtroDePesquisa.value) ||
            item.cliente.toLowerCase().includes(filtroDePesquisa.value.toLowerCase()) ||
            item.status.toLowerCase().includes(filtroDePesquisa.value.toLowerCase()) ||
            item.criacao.toLowerCase().includes(filtroDePesquisa.value.toLowerCase()) ||
            item.vencimento.toLowerCase().includes(filtroDePesquisa.value.toLowerCase()),
        )
      } else {
        return this.items
      }
    },
  },

  methods: {
    handleSearch(search) {
      filtroDePesquisa.value = search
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
.status-col{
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

@media (max-width: 600px) {
  .main-container {
    overflow: scroll;
  }
}
</style>
