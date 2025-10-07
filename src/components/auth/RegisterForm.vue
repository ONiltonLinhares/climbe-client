<template>
  <div class="register-form-container">
    <form @submit.prevent="handleSubmit" class="login-form" novalidate>
      <img src="/public/img/climbe-logo.png" alt="Climb Logo" class="brand-logo mb-4" />
      <h2 class="form-title mb-4">Criar Acesso</h2>

      <div class="form-group mb-3">
        <input
          type="text"
          class="form-control"
          :class="{ 'is-invalid': nome_completoError }"
          id="floatingName"
          placeholder=" "
          v-model="userData.nome_completo"
          @blur="validatenome_completo"
          required
        />
        <label for="floatingName">Nome completo</label>
        <div v-if="nome_completoError" class="invalid-feedback">
          {{ nome_completoError }}
        </div>
      </div>

      <div class="form-group mb-3">
        <input
          type="text"
          class="form-control"
          :class="{ 'is-invalid': cpfError }"
          id="floatingCpf"
          placeholder=" "
          v-model="userData.cpf"
          @input="formatCpf"
          @blur="validateCpf"
          maxlength="14"
          required
        />
        <label for="floatingCpf">CPF</label>
        <div v-if="cpfError" class="invalid-feedback">
          {{ cpfError }}
        </div>
      </div>

      <div class="form-group mb-3">
        <input
          type="email"
          class="form-control"
          :class="{ 'is-invalid': emailError }"
          id="floatingEmail"
          placeholder=" "
          v-model="userData.email"
          @blur="validateEmail"
          required
        />
        <label for="floatingEmail">Digite seu email</label>
        <div v-if="emailError" class="invalid-feedback">
          {{ emailError }}
        </div>
      </div>

      <div class="form-group mb-4">
        <input
          type="password"
          class="form-control"
          :class="{ 'is-invalid': senhaError }"
          id="floatingsenha"
          placeholder=" "
          v-model="userData.senha"
          @blur="validatesenha"
          required
        />
        <label for="floatingsenha">Crie uma senha</label>
        <div v-if="senhaError" class="invalid-feedback">
          {{ senhaError }}
        </div>
      </div>

      <button type="submit" class="w-100 btn btn-acessar" :disabled="isLoading">
        <span
          v-if="isLoading"
          class="spinner-border spinner-border-sm"
          role="status"
          aria-hidden="true"
        ></span>
        {{ isLoading ? 'SOLICITANDO...' : 'SOLICITAR ACESSO' }}
      </button>

      <Transition name="fade-form-element">
        <div v-if="alertaUser" class="alert alert-danger mt-3">
          {{ alertaUser }}
        </div>
      </Transition>

      <div class="text-center mt-4 register-link">
        <p>Já possui uma conta?</p>
        <a href="#" @click.prevent="switchToLogin" class="text-decoration-none">Clique aqui</a>
      </div>
    </form>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'

export default {
  emits: ['showLogin', 'registerSuccess'],

  data() {
    return {
      userData: {
        nome_completo: '',
        cpf: '',
        email: '',
        senha: '',
      },
      isLoading: false,
      nome_completoError: '',
      cpfError: '',
      emailError: '',
      senhaError: '',
      alertaUser: '',
      authStore: null,
    }
  },

  created() {
    this.authStore = useAuthStore()
  },

  methods: {
    switchToLogin() {
      this.$emit('showLogin')
    },

    validatenome_completo() {
      this.nome_completoError = ''
      const name = this.userData.nome_completo.trim()
      if (!name) {
        this.nome_completoError = 'O campo de nome é obrigatório.'
      } else if (name.split(' ').length < 2) {
        this.nome_completoError = 'Por favor, insira seu nome completo.'
      }
    },

    validateEmail() {
      this.emailError = ''
      if (!this.userData.email) {
        this.emailError = 'O campo de email é obrigatório.'
      } else if (!/\S+@\S+\.\S+/.test(this.userData.email)) {
        this.emailError = 'Por favor, insira um endereço de email válido.'
      }
    },

    validatesenha() {
      this.senhaError = ''
      if (!this.userData.senha) {
        this.senhaError = 'O campo de senha é obrigatório.'
      } else if (this.userData.senha.length < 4) {
        this.senhaError = 'A senha deve ter pelo menos 4 caracteres.'
      }
    },

    validateCpf() {
      this.cpfError = ''
      if (!this.userData.cpf) {
        this.cpfError = 'O campo de CPF é obrigatório.'
      } else if (!this.isValidCpf(this.userData.cpf)) {
        this.cpfError = 'Por favor, insira um CPF válido.'
      }
    },

    formatCpf() {
      let digits = this.userData.cpf.replace(/\D/g, '')
      if (digits.length > 11) digits = digits.slice(0, 11)

      if (digits.length > 9) {
        digits = `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`
      } else if (digits.length > 6) {
        digits = `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`
      } else if (digits.length > 3) {
        digits = `${digits.slice(0, 3)}.${digits.slice(3)}`
      }
      this.userData.cpf = digits
    },

    isValidCpf(cpf) {
      if (!cpf) return false
      const cpfDigits = cpf.trim().replace(/\D/g, '')
      if (cpfDigits.length !== 11 || /^(\d)\1{10}$/.test(cpfDigits)) return false

      let sum = 0
      for (let i = 0; i < 9; i++) {
        sum += parseInt(cpfDigits.charAt(i)) * (10 - i)
      }
      let remainder = sum % 11
      let digit1 = remainder < 2 ? 0 : 11 - remainder

      if (digit1 !== parseInt(cpfDigits.charAt(9))) {
        return false
      }

      sum = 0
      for (let i = 0; i < 10; i++) {
        sum += parseInt(cpfDigits.charAt(i)) * (11 - i)
      }
      remainder = sum % 11
      let digit2 = remainder < 2 ? 0 : 11 - remainder

      if (digit2 !== parseInt(cpfDigits.charAt(10))) {
        return false
      }

      return true
    },

    validateForm() {
      this.validatenome_completo()
      this.validateCpf()
      this.validateEmail()
      this.validatesenha()

      return !this.nome_completoError && !this.cpfError && !this.emailError && !this.senhaError
    },

    async handleSubmit() {
      if (!this.validateForm()) {
        console.log('Formulário de cadastro inválido.')
        return
      }

      this.isLoading = true
      this.alertaUser = ''

      try {
        await this.authStore.register(this.userData)
        this.alertaUser = 'Acesso solicitado!'
        console.log(this.userData)
      } catch (error) {
        console.log('Erro: ', error)
        this.alertaUser = error.message || 'Ocorreu um erro ao solicitar o acesso.'
      } finally {
        this.isLoading = false
      }
    },
  },
}
</script>

<style scoped>
.register-form-container {
  padding: 20px;
}

.login-form {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.brand-logo {
  max-width: 150px;
  margin-bottom: 20px;
}

.form-title {
  color: #fff;
  font-size: 2.2rem;
  font-weight: 600;
  margin-bottom: 25px;
}

.form-group {
  position: relative;
  width: 100%;
}

.form-control {
  background-color: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.4);
  color: #fff;
  padding: 1rem 1.25rem;
  height: auto;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.form-control::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.form-control:focus {
  background-color: rgba(255, 255, 255, 0.3);
  border-color: #007bff;
  box-shadow: 0 0 0 0.25rem rgba(0, 123, 255, 0.25);
  color: #fff;
}

.form-group label {
  position: absolute;
  top: 50%;
  left: 1.25rem;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.7);
  pointer-events: none;
  transition: all 0.3s ease;
}

.form-control:focus + label,
.form-control:not(:placeholder-shown) + label {
  top: 10px;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.8);
  transform: translateY(0);
}

.form-control:not(:placeholder-shown) + label {
  opacity: 1;
}

.btn-acessar {
  background-color: #7ac1bd;
  border-color: #7ac1bd;
  color: #fff;
  padding: 0.75rem 1.5rem;
  font-size: 1.2rem;
  font-weight: 600;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease,
    transform 0.2s ease,
    box-shadow 0.3s ease;
}

.btn-acessar:hover {
  background-color: #6ab3ad;
  border-color: #6ab3ad;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.btn-acessar:active {
  background-color: #61a39e !important;
  border-color: #61a39e !important;
  color: #ffffff !important;
  transform: translateY(1px);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.btn-acessar:disabled {
  background-color: #cccccc;
  border-color: #cccccc;
  opacity: 0.65;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.register-link p,
.register-link a {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  margin-bottom: 0;
}

.register-link a {
  font-weight: 600;
  color: #007bff;
}

.register-link a:hover {
  color: #0056b3;
  text-decoration: underline !important;
}

.invalid-feedback {
  color: #ffcdd2;
  font-weight: 500;
  margin-top: 0.25rem;
  font-size: 0.875em;
  text-align: left;
  width: 100%;
}

.alert-danger {
  background-color: rgba(220, 53, 69, 0.2);
  border-color: rgba(220, 53, 69, 0.4);
  color: #f8d7da;
}

.fade-form-element-enter-active,
.fade-form-element-leave-active {
  transition: opacity 0.5s ease;
}

.fade-form-element-enter-from,
.fade-form-element-leave-to {
  opacity: 0;
}
</style>
