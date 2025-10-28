<template>
  <div class="container mt-5">
    <h2 class="mb-3 pt-5 text-light">Cadastro de Usuário</h2>

    <form @submit.prevent="onSubmit" novalidate>
      <div class="display">
        <div class="g-3">
          <div class="col-md-6">
            <label for="nome" class="form-label">Nome Completo</label>
            <input type="text" id="nome" class="form-control" v-model="form.nome" required />
            <div class="invalid-feedback">Informe o nome completo.</div>
          </div>

          <div class="col-md-6">
            <label for="cpf" class="form-label">CPF</label>
            <input type="text" id="cpf" class="form-control" v-model="form.cpf" required />
            <div class="invalid-feedback">Informe um CPF valido.</div>
          </div>

          <div class="col-md-6">
            <label for="email" class="form-label">E-mail</label>
            <input type="email" id="email" class="form-control" v-model="form.email" required />
            <div class="invalid-feedback">Informe um e-mail válido.</div>
          </div>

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

          <div class="col-md-6">
            <label for="cargo" class="form-label">Cargo</label>
            <select id="cargo" class="form-select form-control" v-model="form.cargo" required>
              <option disabled value="">Selecione o cargo</option>
              <option>Administrador</option>
              <option>Gerente</option>
              <option>Analista</option>
            </select>
          </div>
        </div>
        <div>
          <div class="form-label">Situação da conta</div>
          <div class="btn-group" role="group" aria-label="Basic radio toggle button group">
            <input
              type="radio"
              class="btn-check"
              name="btnradio"
              id="btnradio1"
              autocomplete="off"
              checked
            />
            <label class="btn btn-outline-primary" for="btnradio1">Ativa</label>
            <input
              type="radio"
              class="btn-check"
              name="btnradio"
              id="btnradio2"
              autocomplete="off"
            />
            <label class="btn btn-outline-primary" for="btnradio2">Inativa</label>
          </div>
        </div>
      </div>
      <!-- Botões -->
      <div class="d-flex justify-content-end gap-4">
        <button type="button" class="btn btn-secondary btn-cancel" @click="onReset">
          Cancelar
        </button>
        <button type="submit" class="btn btn-primary btn-submit">Finalizar Cadastro</button>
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
  padding: 20px;
  border-radius: 25px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
.form-control {
  background-color: rgba(51, 65, 85, 0.627);
  border: 1px solid #475569;
  color: #e2e8f0;
  border-radius: 8px;
  padding: 0.75rem 1rem;
}
.form-label {
  color: #ffffff;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  font-weight: 600;
}
.display {
  display: flex;
  justify-content: space-between;
}
.form-control:focus {
  background-color: rgba(51, 65, 85, 0.7);
  color: #e2e8f0;
  border-color: #22d3ee;
  box-shadow: 0 0 0 0.25rem rgba(34, 211, 238, 0.25);
}
.form-control::placeholder {
  color: #64748b;
}

.btn-cancel {
  background-color: #64748b;
  color: #e2e8f0;
  width: 12vw;
}

.btn-cancel:hover {
  background-color: #94a3b8;
}

.btn-submit {
  background-color: #14b8a6;
  color: #fff;
  width: 12vw;
}

.btn-submit:hover {
  background-color: #2dd4bf;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(20, 184, 166, 0.3);
}

.btn-submit:disabled {
  background-color: #555;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}
.btn-outline-primary {
  color: #14b8a6;
  border-color: #14b8a6;
  background-color: transparent;
  transition: all 0.2s;
  width: 8vw;
}
.btn-outline-primary:hover {
  background-color: #14b8a6;
  color: white;
}
.btn-check:checked + .btn-outline-primary {
  background-color: #14b8a6;
  color: white;
  border-color: #14b8a6;
}
.btn-outline-primary:not(:checked) {
  background-color: transparent;
  color: #14b8a6;
  border-color: #14b8a6;
}
.btn-outline-primary:focus {
  box-shadow: 0 0 0 0.2rem rgba(20, 184, 166, 0.3);
}

.display input {
  width: 35vw;
}
</style>
