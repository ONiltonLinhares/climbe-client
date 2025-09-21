<template>
  <div class="register-form-container">
    <form @submit.prevent="handleSubmit" class="login-form" novalidate>
      <img src="/public/img/climbe-logo.png" alt="Climb Logo" class="brand-logo mb-4" />
      <h2 class="form-title mb-4">Criar Acesso</h2>

      <div class="form-group mb-3">
        <input
          type="text"
          class="form-control"
          :class="{ 'is-invalid': fullNameError }"
          id="floatingName"
          placeholder=" "
          v-model="formData.fullName"
          @blur="validateFullName"
          required
        />
        <label for="floatingName">Nome completo</label>
        <div v-if="fullNameError" class="invalid-feedback">
          {{ fullNameError }}
        </div>
      </div>

      <div class="form-group mb-3">
        <input
          type="email"
          class="form-control"
          :class="{ 'is-invalid': emailError }"
          id="floatingEmail"
          placeholder=" "
          v-model="formData.email"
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
          :class="{ 'is-invalid': passwordError }"
          id="floatingPassword"
          placeholder=" "
          v-model="formData.password"
          @blur="validatePassword"
          required
        />
        <label for="floatingPassword">Crie uma senha</label>
        <div v-if="passwordError" class="invalid-feedback">
          {{ passwordError }}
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
        <div v-if="generalError" class="alert alert-danger mt-3">
          {{ generalError }}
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
export default {
  emits: ['showLogin', 'registerSuccess'],

  data() {
    return {
      formData: {
        fullName: '',
        email: '',
        password: '',
      },
      isLoading: false,
      fullNameError: '',
      emailError: '',
      passwordError: '',
      generalError: '',
    }
  },

  methods: {
    switchToLogin() {
      this.$emit('showLogin')
    },

    validateFullName() {
      this.fullNameError = ''
      const name = this.formData.fullName.trim()
      if (!name) {
        this.fullNameError = 'O campo de nome é obrigatório.'
        return false
      } else if (name.split(' ').length < 2) {
        this.fullNameError = 'Por favor, insira seu nome completo.'
        return false
      } else if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(name)) {
        this.fullNameError = 'O nome deve conter apenas letras e espaços.'
        return false
      }
      return true
    },

    validateEmail() {
      this.emailError = ''
      if (!this.formData.email) {
        this.emailError = 'O campo de email é obrigatório.'
        return false
      } else if (!/\S+@\S+\.\S+/.test(this.formData.email)) {
        this.emailError = 'Por favor, insira um endereço de email válido.'
        return false
      }
      return true
    },

    validatePassword() {
      this.passwordError = ''
      if (!this.formData.password) {
        this.passwordError = 'O campo de senha é obrigatório.'
        return false
      } else if (this.formData.password.length < 4) {
        this.passwordError = 'A senha deve ter pelo menos 4 caracteres.'
        return false
      }
      return true
    },

    handleSubmit() {
      const isFormValid = [
        this.validateFullName(),
        this.validateEmail(),
        this.validatePassword(),
      ].every(Boolean)

      if (!isFormValid) {
        console.log('Formulário de cadastro inválido.')
        return
      }

      this.isLoading = true
      this.generalError = ''

      console.log('Formulário válido! Enviando dados para o backend:', this.formData)
      setTimeout(() => {
        // Aqui você trataria a resposta do backend
        // Exemplo de sucesso:
        // this.$emit('registerSuccess'); // Note o uso de this.$emit

        // Exemplo de erro (ex: email já cadastrado):
        // this.generalError = 'Este email já está em uso.';

        this.isLoading = false
      }, 2000)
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

.form-control:focus + label {
  top: 10px;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.8);
  transform: translateY(0);
}

.form-control:not(:placeholder-shown) + label {
  opacity: 0;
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
