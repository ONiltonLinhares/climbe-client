<template>
  <div class="container-fluid main-container">
    <div>
      
    </div>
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
        <tr v-for="item in items" :key="item.id">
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
export default {
  name: 'TabelaContratos',
  
  props: {
    items: {
      type: Array,
      required: true,
    },
  },
 
  
}
</script>

<style scoped>
.main-container {
  padding: 50px;
  border-radius: 20px;
  border: 1px #475569 solid;
  margin-top: 10px;
  width: 85vw;
  overflow: hidden;
  background-color: rgba(30, 41, 59, 0.6);
}
.table {
  background-color: transparent;
  
}
</style>
