<template>
  <div class="container mt-5">
    <h2 class="mb-3 text-light">Cadastro de Usuário</h2>

    <form @submit.prevent="onSubmit" novalidate>
      <div class="display">
        <div class="g-3">
          <!-- Nome -->
          <div class="col-md-6">
            <label for="nome" class="form-label">Nome Completo</label>
            <input type="text" id="nome" class="form-control" v-model="form.nome" required />
            <div class="invalid-feedback">Informe o nome completo.</div>
          </div>

          <!-- CPF -->
          <div class="col-md-6">
            <label for="cpf" class="form-label">CPF</label>
            <input type="text" id="cpf" class="form-control" v-model="form.cpf" required />
            <div class="invalid-feedback">Informe um CPF valido.</div>
          </div>

          <!-- Email -->
          <div class="col-md-6">
            <label for="email" class="form-label">E-mail</label>
            <input type="email" id="email" class="form-control" v-model="form.email" required />
            <div class="invalid-feedback">Informe um e-mail válido.</div>
          </div>

          <!-- Telefone -->
          <div class="col-md-6">
            <label for="telefone" class="form-label">Contato</label>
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
              <option disabled value="">Selecione o cargo</option>
              <option>Administrador</option>
              <option>Gerente</option>
              <option>Analista</option>
            </select>
            <div class="invalid-feedback">Escolha um cargo.</div>
          </div>
        </div>
        <div>
          <div class="btn-group" role="group" aria-label="Basic radio toggle button group">
            <input
              type="radio"
              class="btn-check"
              name="btnradio"
              id="btnradio1"
              autocomplete="off"
              checked
            />
            <label class="btn btn-outline-primary" for="btnradio1">Ativo</label>
            <input
              type="radio"
              class="btn-check"
              name="btnradio"
              id="btnradio2"
              autocomplete="off"
            />
            <label class="btn btn-outline-primary" for="btnradio2">Inativo</label>
          </div>
        </div>
      </div>
      <!-- Botões -->
      <div class="d-flex justify-content-end gap-4">
        <button type="button" class="btn btn-secondary" @click="onReset">Cancelar</button>
        <button type="submit" class="btn btn-primary">Finalizar Cadastro</button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  nome: '',
  email: '',
  cpf: '',
  telefone: '',
  cargo: '',
})

function onSubmit() {
  if (!form.nome || !form.email || !form.cargo || !form.cpf) {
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
  color: #fff;
  border: solid 0.2px #475569;
  padding: 20px;
  border-radius: 25px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.display {
  display: flex;
  justify-content: space-between;
}

.display input {
  width: 35vw;
}
</style>
