<template>
  <FormPesquisa @search="handleSearch" />
  <div class="container-fluid main-container">
    <table class="table table-dark table-hover table-borderless">
      <thead class="">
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
          <th scope="row">{{ item.id }}</th>
          <td>{{ item.cliente }}</td>
          <td>{{ item.criacao }}</td>
          <td>{{ item.vencimento }}</td>
          <td>{{ item.status }}</td>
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
  },
}
</script>

<style scoped>
.main-container {
  padding: 50px;
  border-radius: 20px;
  border: 1px #475569 solid;

  width: 85vw;
  overflow: hidden;
  background-color: rgba(30, 41, 59, 0.6);
}
.table {
  background-color: transparent;
}
</style>
