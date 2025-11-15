<template>
  <div class="form-container pt-4">
    <form @submit.prevent="onSubmit" novalidate>
      <div class="form-layout">
        <div class="form-fields">
          <fieldset class="form-section">
            <legend class="section-title">Dados do Usuário</legend>
            <div class="row">
              <div class="col-md-6mb-3">
                <label for="nome" class="form-label">Nome Completo</label>
                <input
                  type="text"
                  id="nome"
                  class="form-control"
                  :class="{ 'is-invalid': errors.nome }"
                  v-model="form.nome"
                  placeholder="Insira o nome completo"
                />
                <div v-if="errors.nome" class="invalid-feedback">{{ errors.nome }}</div>
              </div>

              <div class="col-md-6mb-3">
                <label for="cpf" class="form-label">CPF</label>
                <input
                  type="text"
                  id="cpf"
                  class="form-control"
                  :class="{ 'is-invalid': errors.cpf }"
                  v-model="form.cpf"
                  @input="formatCpf"
                  placeholder="000.000.000-00"
                />
                <div v-if="errors.cpf" class="invalid-feedback">{{ errors.cpf }}</div>
              </div>

              <div class="col-md-6mb-3">
                <label for="email" class="form-label">E-mail</label>
                <input
                  type="email"
                  id="email"
                  class="form-control"
                  :class="{ 'is-invalid': errors.email }"
                  v-model="form.email"
                  placeholder="usuario@email.com"
                />
                <div v-if="errors.email" class="invalid-feedback">{{ errors.email }}</div>
              </div>

              <div class="col-md-6mb-3">
                <label for="telefone" class="form-label">Contato</label>
                <input
                  type="tel"
                  id="telefone"
                  class="form-control"
                  :class="{ 'is-invalid': errors.telefone }"
                  v-model="form.telefone"
                  @input="formatTelefone('telefone')"
                  placeholder="(00) 00000-0000"
                />
                <div v-if="errors.telefone" class="invalid-feedback">{{ errors.telefone }}</div>
              </div>

              <div class="col-md-6mb-3">
                <label for="cargo" class="form-label">Cargo</label>
                <select
                  id="cargo"
                  class="form-control"
                  :class="{ 'is-invalid': errors.cargo }"
                  v-model="form.cargo"
                >
                  <option disabled value="">Selecione o cargo</option>
                  <option value="Administrador">Administrador</option>
                  <option value="Gerente">Gerente</option>
                  <option value="Analista">Analista</option>
                </select>
                <div v-if="errors.cargo" class="invalid-feedback">{{ errors.cargo }}</div>
              </div>

              <div class="col-md-6mb-3">
                <label for="status" class="form-label">Status</label>
                <select
                  id="status"
                  class="form-control"
                  :class="{ 'is-invalid': errors.status }"
                  v-model="form.status"
                >
                  <option value="Ativo">Ativo</option>
                  <option value="Inativo">Inativo</option>
                </select>
                <div v-if="errors.status" class="invalid-feedback">{{ errors.status }}</div>
              </div>
            </div>
            <div class="form-actions-wrapper">
              <div v-if="submissionError" class="error-message">
                <div class="error-message-box">
                  <strong>Ocorreu um erro:</strong> {{ submissionError }}
                </div>
              </div>
              <div class="action-buttons">
                <button type="button" class="btn btn-cancel" @click="onReset">Cancelar</button>
                <button type="submit" class="btn btn-submit" :disabled="isSubmitting">
                  {{ isSubmitting ? 'Enviando...' : 'Finalizar Cadastro' }}
                </button>
              </div>
            </div>
            </fieldset>
        </div>
        </div>
      </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      form: {
        nome: '',
        cpf: '',
        email: '',
        telefone: '',
        cargo: '',
        status: 'Ativo', // Default
      },
      errors: {},
      initialFormState: null,
      isSubmitting: false,
      submissionError: null,
    }
  },
  methods: {
    // --- MÉTODOS DE VALIDAÇÃO E FORMATAÇÃO ---

    isValidEmail(email) {
      if (!email) return false
      const re = /^\S+@\S+\.\S+$/
      return re.test(String(email).toLowerCase())
    },

    isValidCpf(cpf) {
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
    },

    formatCpf() {
      let digits = this.form.cpf.replace(/\D/g, '')
      if (digits.length > 11) digits = digits.slice(0, 11)

      digits = digits.replace(/(\d{3})(\d)/, '$1.$2')
      digits = digits.replace(/(\d{3})(\d)/, '$1.$2')
      digits = digits.replace(/(\d{3})(\d{1,2})$/, '$1-$2')

      this.form.cpf = digits
      if (this.errors.cpf) delete this.errors.cpf
    },

    formatTelefone(fieldName) {
      let digits = this.form[fieldName].replace(/\D/g, '')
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
      this.form[fieldName] = digits
      if (this.errors[fieldName]) delete this.errors[fieldName]
    },

    validateForm() {
      this.errors = {}

      if (!this.form.nome.trim()) this.errors.nome = 'Nome é obrigatório.'
      if (!this.form.cpf) this.errors.cpf = 'CPF é obrigatório.'
      else if (!this.isValidCpf(this.form.cpf)) this.errors.cpf = 'CPF inválido.'
      if (!this.form.email) this.errors.email = 'E-mail é obrigatório.'
      else if (!this.isValidEmail(this.form.email))
        this.errors.email = 'Formato de e-mail inválido.'
      if (!this.form.telefone) this.errors.telefone = 'Telefone é obrigatório.'
      else if (this.form.telefone.replace(/\D/g, '').length < 10)
        this.errors.telefone = 'Telefone inválido.'
      if (!this.form.cargo) this.errors.cargo = 'Cargo é obrigatório.'
      if (!this.form.status) this.errors.status = 'Status é obrigatório.'

      return Object.keys(this.errors).length === 0
    },

    // --- MÉTODOS DE FUNCIONALIDADE ---

    async onSubmit() {
      this.submissionError = null
      if (!this.validateForm()) {
        return
      }

      this.isSubmitting = true
      try {
        // Simula uma chamada de API
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Em caso de sucesso:
        console.log('Dados enviados:', this.form)
        alert('Cadastro realizado com sucesso!')
        this.onReset()
      } catch (error) {
        console.error('Falha no envio do formulário:', error)
        this.submissionError = error.message || 'Não foi possível completar o cadastro.'
      } finally {
        this.isSubmitting = false
      }
    },

    onReset() {
      Object.assign(this.form, this.initialFormState)
      this.errors = {}
      this.submissionError = null
      this.isSubmitting = false
    },
  },
  created() {
    // Salva o estado inicial para o Reset
    this.initialFormState = JSON.parse(JSON.stringify(this.form))
  },
}
</script>

<style scoped>
/* ESTILOS COPIADOS DO PRIMEIRO ARQUIVO PARA MANTER A IDENTIDADE VISUAL */
form {
  color: #fff;
  background-color: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  padding: 2.5rem 0;
  border-radius: 16px;
  border: none;
  box-shadow: none;
}

.form-layout {
  display: flex;
  flex-wrap: wrap;
  gap: 2.5rem;
  justify-content: center; /* Alterado de space-between */
  max-width: 800px; /* Alterado de 1600px */
  margin: 0 auto;
  padding: 0 2rem;
}

.form-fields {
  flex: 2;
  min-width: 300px;
  display: flex;
  gap: 2.5rem;
}

.form-fields .form-section {
  flex: 1;
  min-width: 0;
}

.section-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #334155;
}

.form-label {
  color: #ffffff;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  font-weight: 600;
}

.form-control {
  background-color: rgba(51, 65, 85, 0.627);
  border: 1px solid #475569;
  color: #e2e8f0;
  border-radius: 8px;
  padding: 0.75rem 1rem;
}

/* Estilo para o <select> ter a aparência dark */
select.form-control {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%2394a3b8' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 16px 12px;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
}

select.form-control option {
  background-color: #1e293b;
  color: #e2e8f0;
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

.form-actions-wrapper {
  width: 100%;
  padding-top: 1.5rem;
}

.action-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  width: 100%;
  padding-top: 1.5rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-cancel {
  background-color: #64748b;
  color: #e2e8f0;
}

.btn-cancel:hover {
  background-color: #94a3b8;
}

.btn-submit {
  background-color: #14b8a6;
  color: #fff;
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

.row {
  --bs-gutter-x: 1.5rem;
}

.error-message {
  width: 100%;
  margin-bottom: 1.5rem;
  color: #f87171;
  text-align: center;
}

.error-message-box {
  background-color: #450a0a;
  border: 1px solid #7f1d1d;
  padding: 1rem;
  border-radius: 8px;
}

@media (max-width: 1200px) {
  .form-fields {
    flex-direction: column;
  }
}

.is-invalid {
  border-color: #f87171 !important;
}

select.form-control.is-invalid {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23f87171' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e");
}

.invalid-feedback {
  color: #f87171;
  font-size: 0.8rem;
  margin-top: 0.25rem;
  width: 100%;
  text-align: left;
}

.col-md-6mb-3 {
  background-color: rgba(0, 0, 0, 0.09);
  padding: 2%;
}
</style>