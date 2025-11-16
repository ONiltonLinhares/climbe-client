<template>
  <div class="login-form-container">
    <form @submit.prevent="handleSubmit" class="login-form" novalidate>
      <img src="/public/img/climbe-logo.png" alt="Climb Logo" class="brand-logo mb-4" />
      <h2 class="form-title mb-4">Portal do Sócio</h2>

      <div class="form-group mb-3">
        <input
          type="email"
          class="form-control"
          :class="{ 'is-invalid': emailError }"
          id="floatingEmail"
          placeholder=" "
          v-model="userData.email"
          required
        />
        <label for="floatingEmail">Digite seu email</label>
        <div v-if="emailError" class="invalid-feedback">
          {{ emailError }}
        </div>
      </div>

      <div class="form-group mb-4">
        <input
          type="senha"
          class="form-control"
          :class="{ 'is-invalid': senhaError }"
          id="floatingsenha"
          placeholder=" "
          v-model="userData.senha"
          required
        />
        <label for="floatingsenha">Digite sua senha</label>
        <div v-if="senhaError" class="invalid-feedback">
          {{ senhaError }}
        </div>
      </div>

      <Transition name="fade-form-element">
        <div v-if="alertaUser" class="alert alert-danger mt-3">
          {{ alertaUser }}
        </div>
      </Transition>

      <button type="submit" class="w-100 btn btn-acessar" :disabled="isLoading">
        <span
          v-if="isLoading"
          class="spinner-border spinner-border-sm"
          role="status"
          aria-hidden="true"
        ></span>
        {{ isLoading ? 'ACESSANDO...' : 'ACESSAR' }}
      </button>
      <div class="text-center mt-4">
        <GoogleLoginButton @loginSuccess="handleSuccessfulGoogleLogin" />
      </div>
      <Transition name="fade-form-element">
        <div v-if="alertaUser" class="alert alert-danger mt-3">
          {{ alertaUser }}
        </div>
      </Transition>

      <div class="text-center mt-4 register-link">
        <p>É sócio e ainda não tem acesso?</p>
        <a href="#" @click.prevent="switchToRegisterView" class="text-decoration-none"
          >Clique aqui</a
        >
      </div>
    </form>
  </div>
</template>

<script>
import GoogleLoginButton from './GoogleLoginButton.vue'
import { useAuthStore } from '@/stores/auth/auth'
export default {
  components: {
    GoogleLoginButton,
  },
  emits: ['showRegister'],

  data() {
    return {
      userData: {
        email: '',
        senha: '',
      },
      isLoading: false,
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
    switchToRegisterView() {
      this.$emit('showRegister')
    },

    validateForm() {
      this.emailError = ''
      this.senhaError = ''
      this.alertaUser = ''
      let isValid = true

      // VALIDAÇÃO INPUT EMAIL
      if (!this.userData.email) {
        this.emailError = 'O campo de email é obrigatório.'
        isValid = false
      } else if (!/\S+@\S+\.\S+/.test(this.userData.email)) {
        this.emailError = 'Por favor, insira um endereço de email válido.'
        isValid = false
      }
      // VALIDAÇÃO INPUT SENHA
      if (!this.userData.senha) {
        this.senhaError = 'O campo de senha é obrigatório.'
        isValid = false
      } else if (this.userData.senha.length < 4) {
        this.senhaError = 'A senha deve ter pelo menos 4 caracteres.'
        isValid = false
      }

      return isValid
    },

    // FUNÇÃO PARA ENVIAR O FORM PARA O BACKEND
    async handleSubmit() {
      if (!this.validateForm()) {
        return
      }

      this.isLoading = true
      this.alertaUser = ''

      try {
        await this.authStore.login(this.userData)
      } catch (error) {
        console.error('Falha no Submit:', error)
        this.alertaUser = 'Credenciais inválidas. Por favor, tente novamente.'
      } finally {
        this.isLoading = false
      }
    },
  },
}
</script>
<style scoped>
.login-form-container {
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
  margin-bottom: 2.5rem;
}

.form-control {
  background-color: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.4);
  color: #fff;
  padding: 1.5rem 1.25rem 0.5rem 1.25rem;
  height: auto;
  border-radius: 8px;
  transition: all 0.3s ease;
  font-size: 1.25rem;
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
  left: 1.25rem;
  top: 1.1rem;
  color: rgba(255, 255, 255, 0.7);
  pointer-events: none;
  transition: all 0.3s ease;
  font-size: 1.1rem;
  background: transparent;
  padding: 0 0.25rem;
  z-index: 2;
}

.form-control:focus + label,
.form-control:not(:placeholder-shown) + label {
  top: 0.3rem;
  left: 1.1rem;
  font-size: 0.9rem;
  padding: 0 0.25rem;
  z-index: 3;
}

.form-control:placeholder-shown + label {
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

:deep(button) {
  width: 100%;
  padding: 0.75rem 1.5rem;
  font-size: 1.2rem;
  font-weight: 600;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;

  background-color: #7ac1bd !important;
  border-color: #7ac1bd !important;
  color: #fff !important;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

:deep(button:hover) {
  background-color: #6ab3ad !important;
  border-color: #6ab3ad !important;
  color: #fff !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2) !important;
  transform: translateY(-2px);
}

:deep(button:active) {
  background-color: #61a39e !important;
  border-color: #61a39e !important;
  color: #ffffff !important;
  transform: translateY(1px);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}
</style>
