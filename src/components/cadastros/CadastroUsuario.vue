<template>
  <div class="container mt-5">
    <h2 class="mb-3 text-light">Cadastro de Usuário</h2>

    <form @submit.prevent="onSubmit" novalidate>
      <div class="row g-3">
        <!-- Nome -->
        <div class="col-md-6">
          <label for="nome" class="form-label">Nome</label>
          <input type="text" id="nome" class="form-control" v-model="form.nome" required />
          <div class="invalid-feedback">Informe o nome completo.</div>
        </div>

        <!-- Email -->
        <div class="col-md-6">
          <label for="email" class="form-label">E-mail</label>
          <input type="email" id="email" class="form-control" v-model="form.email" required />
          <div class="invalid-feedback">Informe um e-mail válido.</div>
        </div>

        <!-- Telefone -->
        <div class="col-md-6">
          <label for="telefone" class="form-label">Telefone</label>
          <input
            type="tel"
            id="telefone"
            class="form-control"
            v-model="form.telefone"
            placeholder="(xx) xxxxx-xxxx"
          />
        </div>

        <!-- Cargo -->
        <div class="col-md-6">
          <label for="cargo" class="form-label">Cargo</label>
          <select id="cargo" class="form-select" v-model="form.cargo" required>
            <option disabled value="">Selecione...</option>
            <option>Administrador</option>
            <option>Gerente</option>
            <option>Analista</option>
          </select>
          <div class="invalid-feedback">Escolha um cargo.</div>
        </div>

        <!-- Observações -->
        <div class="col-12">
          <label for="obs" class="form-label">Observações</label>
          <textarea id="obs" class="form-control" rows="3" v-model="form.observacoes"></textarea>
        </div>
      </div>

      <hr class="my-4" />

      <!-- Botões -->
      <div class="d-flex justify-content-end gap-2">
        <button type="button" class="btn btn-secondary" @click="onReset">Limpar</button>
        <button type="submit" class="btn btn-primary">Salvar</button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  nome: '',
  email: '',
  telefone: '',
  cargo: '',
  observacoes: '',
})

function onSubmit() {
  if (!form.nome || !form.email || !form.cargo) {
    alert('Preencha os campos obrigatórios!')
    return
  }
  console.log('Dados enviados:', form)
  alert('Cadastro realizado com sucesso!')
  onReset()
}

function onReset() {
  Object.keys(form).forEach((key) => (form[key] = ''))
}
</script>

<style scoped>
form {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
</style>
