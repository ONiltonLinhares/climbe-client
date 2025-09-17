<template>
  <div class="container-fluid main-container">
    <table class="table table-dark table-hover table-borderless">
      <thead>
        <tr>
          <th scope="col">Código</th>
          <th scope="col">Cliente</th>
          <th scope="col">Criação</th>
          <th scope="col">Vencimento</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">001</th>
          <td>Empresa A</td>
          <td>01/01/2023</td>
          <td>31/12/2023</td>
          <td>Aprovado</td>
        </tr>
        <tr>
          <th scope="row">002</th>
          <td>Empresa B</td>
          <td>01/01/2023</td>
          <td>31/12/2023</td>
          <td>Aprovado</td>
        </tr>
        <tr>
          <th scope="row">003</th>
          <td>Empresa C</td>
          <td>01/01/2023</td>
          <td>31/12/2023</td>
          <td>Em Análise</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: 'TabelaContratos',
  data() {
    return {}
  },
}
</script>

<style scoped>
.main-container {
  padding: 50px;
  border-radius: 20px;
  border: 1px #475569 solid;
  margin-top: 30px;
  width: 85vw;
  overflow-x: hidden;
  background-color: #1e293b91;
}
</style>
