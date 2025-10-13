<template>
  <div class="container mt-5 pt-5">
    <h2 class="mb-4 text-center">Cadastrar Empresa</h2>

    <form @submit.prevent="handleSubmit" class="card p-4 shadow-sm">
      <div class="mb-3">
        <label class="form-label">Nome da Empresa</label>
        <input
          type="text"
          v-model="empresa.nome"
          class="form-control"
          placeholder="Digite o nome da empresa"
          required
        />
      </div>

      <div class="mb-3">
        <label class="form-label">CNPJ</label>
        <input
          type="text"
          v-model="empresa.cnpj"
          class="form-control"
          placeholder="00.000.000/0000-00"
          required
        />
      </div>

      <div class="mb-3">
        <label class="form-label">Endereço</label>
        <input
          type="text"
          v-model="empresa.endereco"
          class="form-control"
          placeholder="Rua, número, bairro, cidade"
        />
      </div>

      <div class="mb-3">
        <label class="form-label">Telefone</label>
        <input
          type="tel"
          v-model="empresa.telefone"
          class="form-control"
          placeholder="(00) 00000-0000"
        />
      </div>

      <button type="submit" class="btn btn-success w-100 mt-3">Cadastrar</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const empresa = ref({
  nome: '',
  cnpj: '',
  endereco: '',
  telefone: '',
})

const handleSubmit = () => {
  console.log('Empresa cadastrada:', empresa.value)
  alert(`Empresa "${empresa.value.nome}" cadastrada com sucesso!`)
  // Aqui futuramente você pode enviar os dados para o backend via axios ou fetch()
  empresa.value = { nome: '', cnpj: '', endereco: '', telefone: '' }
}
</script>

<style scoped>
.container {
  max-width: 600px;
}

.card {
  border-radius: 12px;
  background-color: #1e2b40;
  color: #fff;
}

.form-control {
  background-color: #2c3e50;
  color: #fff;
  border: 1px solid #4f5a69;
}

.form-control:focus {
  background-color: #34495e;
  color: #fff;
  border-color: #7ac1bd;
  box-shadow: 0 0 0 0.2rem rgba(122, 193, 189, 0.25);
}

.btn-success {
  background-color: #7ac1bd;
  border: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-success:hover {
  background-color: #66b1a8;
}
</style>
