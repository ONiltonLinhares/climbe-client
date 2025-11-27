<template>
  <div class="container mt-5">
    <form @submit.prevent="onSubmit" novalidate>
      <div class="display">
        <div class="g-3">
          <div class="col-md-6">
            <label for="nome" class="form-label">Nome Completo</label>
            <input
              type="text"
              id="nome"
              class="form-control"
              v-model="form.nome"
              :class="{ 'is-invalid': errors.nome }"
              @input="validateNome"
              required
            />
            <div v-if="errors.nome" class="invalid-feedback">{{ errors.nome }}</div>
          </div>

          <div class="col-md-6">
            <label for="cpf" class="form-label">CPF</label>
            <input
              type="text"
              id="cpf"
              class="form-control"
              v-model="form.cpf"
              :class="{ 'is-invalid': errors.cpf }"
              @input="onCpfInput"
              required
            />
            <div v-if="errors.cpf" class="invalid-feedback">{{ errors.cpf }}</div>
          </div>

          <div class="col-md-6">
            <label for="email" class="form-label">E-mail</label>
            <input
              type="email"
              id="email"
              class="form-control"
              v-model="form.email"
              :class="{ 'is-invalid': errors.email }"
              @input="validateEmailInput"
              required
            />
            <div v-if="errors.email" class="invalid-feedback">{{ errors.email }}</div>
          </div>

          <div class="col-md-6">
            <label for="telefone" class="form-label">Contato</label>
            <input
              type="tel"
              id="telefone"
              class="form-control"
              v-model="form.telefone"
              :class="{ 'is-invalid': errors.telefone }"
              @input="onTelefoneInput"
              placeholder="(xx) xxxxx-xxxx"
            />
            <div v-if="errors.telefone" class="invalid-feedback">{{ errors.telefone }}</div>
          </div>

          <div class="col-md-6">
            <label for="cargo" class="form-label">Cargo</label>
            <select
              id="cargo"
              class="form-control select-cargo"
              v-model="form.cargo"
              :class="{ 'is-invalid': errors.cargo }"
              @change="validateCargo"
              required
            >
              <option disabled value="">Selecione o cargo</option>
              <option>Administrador</option>
              <option>Gerente</option>
              <option>Analista</option>
            </select>
            <div v-if="errors.cargo" class="invalid-feedback">{{ errors.cargo }}</div>
          </div>
        </div>

        <div>
          <div class="form-label">Situação da conta</div>

          <label class="switch">
            <input type="checkbox" v-model="form.ativo" @change="confirmarAlteracaoStatus" />
            <span class="slider"></span>
          </label>

          <span class="status-label">{{ form.ativo ? 'Ativa' : 'Inativa' }}</span>
        </div>

        <div v-if="mostrarConfirmacao" class="modal-overlay">
          <div class="modal-content">
            <p>Tem certeza que deseja {{ form.ativo ? 'ativar' : 'inativar' }} esta conta?</p>

            <div class="modal-actions">
              <button class="btn btn-secondary" @click="cancelarAlteracaoStatus">Cancelar</button>
              <button class="btn btn-primary" @click="confirmarStatusDefinitivo">Confirmar</button>
            </div>
          </div>
        </div>
      </div>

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
import { reactive, ref } from 'vue'

const form = reactive({
  nome: '',
  email: '',
  cpf: '',
  telefone: '',
  cargo: '',
  ativo: false,
})

const errors = reactive({})

form.ativo = true // valor padrão inicial

const mostrarConfirmacao = ref(false)
let valorAnteriorStatus = form.ativo

function confirmarAlteracaoStatus() {
  mostrarConfirmacao.value = true
}

function cancelarAlteracaoStatus() {
  form.ativo = valorAnteriorStatus
  mostrarConfirmacao.value = false
}

function confirmarStatusDefinitivo() {
  valorAnteriorStatus = form.ativo
  mostrarConfirmacao.value = false
}
function isValidEmail(email) {
  if (!email) return false
  const re = /^\S+@\S+\.\S+$/
  return re.test(String(email).toLowerCase())
}

function isValidCpf(cpf) {
  if (!cpf) return false
  const digits = cpf.replace(/\D/g, '')
  if (digits.length !== 11 || /^(\d)\1+$/.test(digits)) return false
  const calcCheck = (len) => {
    let sum = 0
    for (let i = 0; i < len; i++) {
      sum += parseInt(digits[i]) * (len + 1 - i)
    }
    const rest = (sum * 10) % 11
    return rest === 10 ? 0 : rest
  }
  return calcCheck(9) === parseInt(digits[9]) && calcCheck(10) === parseInt(digits[10])
}

function formatCpf() {
  let digits = form.cpf.replace(/\D/g, '')
  if (digits.length > 11) digits = digits.slice(0, 11)

  digits = digits.replace(/(\d{3})(\d)/, '$1.$2')
  digits = digits.replace(/(\d{3})(\d)/, '$1.$2')
  digits = digits.replace(/(\d{3})(\d{1,2})$/, '$1-$2')

  form.cpf = digits
  if (errors.cpf) delete errors.cpf
}

function formatTelefone() {
  const field = 'telefone'
  let digits = (form[field] || '').replace(/\D/g, '')
  if (digits.length > 11) digits = digits.slice(0, 11)

  if (digits.length > 10) {
    digits = digits.replace(/^(\d\d)(\d{5})(\d{4}).*/, '($1) $2-$3')
  } else if (digits.length > 5) {
    digits = digits.replace(/^(\d\d)(\d{4})(\d{0,4}).*/, '($1) $2-$3')
  } else if (digits.length > 2) {
    digits = digits.replace(/^(\d\d)(\d{0,5}).*/, '($1) $2')
  } else {
    digits = digits.replace(/^(\d*)/, '($1')
  }
  form[field] = digits
  if (errors.telefone) delete errors.telefone
}

function validateNome() {
  if (!form.nome || !form.nome.trim()) errors.nome = 'Nome é obrigatório.'
  else if (errors.nome) delete errors.nome
}

function validateEmailInput() {
  if (!form.email) {
    errors.email = 'E-mail é obrigatório.'
  } else if (!isValidEmail(form.email)) {
    errors.email = 'Formato de e-mail inválido.'
  } else {
    if (errors.email) delete errors.email
  }
}

function validateCpfInput() {
  if (!form.cpf) {
    errors.cpf = 'CPF é obrigatório.'
  } else if (!isValidCpf(form.cpf)) {
    errors.cpf = 'CPF inválido.'
  } else {
    if (errors.cpf) delete errors.cpf
  }
}

function validateCargo() {
  if (!form.cargo) errors.cargo = 'Cargo é obrigatório.'
  else if (errors.cargo) delete errors.cargo
}

function onCpfInput() {
  formatCpf()
  if (form.cpf.replace(/\D/g, '').length === 11) {
    validateCpfInput()
  } else {
    if (errors.cpf && form.cpf.replace(/\D/g, '').length < 11) {
      if (form.cpf.trim() === '') {
        errors.cpf = 'CPF é obrigatório.'
      } else {
        delete errors.cpf
      }
    }
  }
}

function onTelefoneInput() {
  formatTelefone()
  const len = form.telefone.replace(/\D/g, '').length
  if (len > 0 && len < 10) {
    errors.telefone = 'Telefone inválido.'
  } else if (len === 0) {
    if (errors.telefone) delete errors.telefone
  } else {
    if (errors.telefone) delete errors.telefone
  }
}

function validateForm() {
  Object.keys(errors).forEach((k) => delete errors[k])

  if (!form.nome || !form.nome.trim()) errors.nome = 'Nome é obrigatório.'
  if (!form.cpf) errors.cpf = 'CPF é obrigatório.'
  else if (!isValidCpf(form.cpf)) errors.cpf = 'CPF inválido.'
  if (!form.email) errors.email = 'E-mail é obrigatório.'
  else if (!isValidEmail(form.email)) errors.email = 'Formato de e-mail inválido.'
  if (form.telefone) {
    const len = form.telefone.replace(/\D/g, '').length
    if (len < 10) errors.telefone = 'Telefone inválido.'
  }
  if (!form.cargo) errors.cargo = 'Cargo é obrigatório.'

  return Object.keys(errors).length === 0
}

function onSubmit() {
  if (!validateForm()) {
    alert('Preencha os campos obrigatórios!')
    return
  }
  console.log('Dados enviados:', form)
  alert('Cadastro realizado com sucesso!')
  onReset()
}

function onReset() {
  Object.keys(form).forEach((key) => (form[key] = ''))
  // limpa erros também
  Object.keys(errors).forEach((k) => delete errors[k])
}
</script>

<style scoped>
form {
  color: #fff;
  padding: 20px;
  border-radius: 25px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

/* Base para input e select */
.input-base,
.form-control,
.select-cargo {
  background-color: rgba(51, 65, 85, 0.627);
  border: 1px solid #475569;
  color: #e2e8f0;
  border-radius: 8px;
  padding: 0.75rem 1rem;
}

/* Focus unificado */
.form-control:focus,
.select-cargo:focus {
  background-color: rgba(51, 65, 85, 0.7);
  color: #e2e8f0;
  border-color: #22d3ee;
  box-shadow: 0 0 0 0.25rem rgba(34, 211, 238, 0.25);
  outline: none;
}

.form-label {
  color: #ffffff;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  font-weight: 600;
}

.display {
  display: flex;
  flex-wrap: wrap;
  gap: 2.5rem;
  justify-content: center; 
  max-width: 800px; 
  margin: 0 auto;
  padding: 0 2rem;
}

.form-control::placeholder {
  color: #64748b;
}

.btn-cancel,
.btn-submit {
  color: #fff;
  width: 12vw;
  border-radius: 6px;
  transition: 0.2s;
}

.btn-cancel {
  background-color: #64748b;
}
.btn-cancel:hover {
  background-color: #94a3b8;
}

.btn-submit {
  background-color: #14b8a6;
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

.select-cargo {
  appearance: none;
  background-image: url("data:image/svg+xml;utf8,<svg fill='white' height='20' width='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'><polygon points='5,7 15,7 10,12'/></svg>");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 14px;
}

.select-cargo option {
  background-color: #1e293b;
  color: #e2e8f0;
}

.display input,
.select-cargo {
  width: 35vw;
}

.is-invalid {
  border-color: #f87171 !important;
}
.invalid-feedback {
  color: #f87171;
  font-size: 0.8rem;
}

.switch {
  position: relative;
  display: inline-block;
  width: 52px;
  height: 26px;
  margin-right: 12px;
  cursor: pointer;
}

.switch input {
  display: none;
}

.slider {
  position: absolute;
  background-color: #64748b;
  border-radius: 26px;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  transition: 0.3s;
}
.slider:before {
  content: '';
  position: absolute;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background-color: white;
  left: 2px;
  bottom: 2px;
  transition: 0.3s;
}
input:checked + .slider {
  background-color: #14b8a6;
}
input:checked + .slider:before {
  transform: translateX(26px);
}

.status-label {
  color: #e2e8f0;
  font-size: 0.95rem;
  font-weight: 500;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
}
.modal-content {
  background: #1e293b;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  width: 320px;
  color: #e2e8f0;
}
.modal-actions {
  margin-top: 1.3rem;
  display: flex;
  justify-content: space-between;
}

/* Responsividade */
@media (max-width: 768px) {
  .display {
    flex-direction: column;
    gap: 1.5rem;
  }
  .display input,
  .select-cargo,
  .btn-cancel,
  .btn-submit,
  .btn-outline-primary {
    width: 100% !important;
  }
  .d-flex.justify-content-end.gap-4 {
    flex-direction: column;
    gap: 1rem;
  }
}

@media (min-width: 1500px) {
  .display input,
  .select-cargo {
    width: 28vw;
  }
  .btn-cancel,
  .btn-submit {
    width: 10vw;
  }
}
</style>
