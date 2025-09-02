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
          v-model="formData.email"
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
          required
        />
        <label for="floatingPassword">Digite sua senha</label>
        <div v-if="passwordError" class="invalid-feedback">
          {{ passwordError }}
        </div>
      </div>

      <Transition name="fade-form-element">
        <div v-if="generalError" class="alert alert-danger mt-3">
          {{ generalError }}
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

      <div class="text-center mt-4 register-link">
        <p>É sócio e ainda não tem acesso?</p>
        <a href="#" @click.prevent="emit('showRegister')" class="text-decoration-none"
          >Clique aqui</a
        >
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import GoogleLoginButton from './GoogleLoginButton.vue'
const emit = defineEmits(['showRegister'])

const formData = reactive({
  email: '',
  password: '',
})

const isLoading = ref(false)
const emailError = ref('')
const passwordError = ref('')
const generalError = ref('')

const validateForm = () => {
  emailError.value = ''
  passwordError.value = ''
  generalError.value = ''
  let isValid = true

  if (!formData.email) {
    emailError.value = 'O campo de email é obrigatório.'
    isValid = false
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    emailError.value = 'Por favor, insira um endereço de email válido.'
    isValid = false
  }

  if (!formData.password) {
    passwordError.value = 'O campo de senha é obrigatório.'
    isValid = false
  } else if (formData.password.length < 8) {
    passwordError.value = 'A senha deve ter pelo menos 8 caracteres.'
    isValid = false
  }

  return isValid
}

const handleSubmit = () => {
  if (!validateForm()) {
    return
  }

  isLoading.value = true
  generalError.value = ''

  setTimeout(() => {
    if (formData.email === 'admin@exemplo.com' && formData.password === 'senha1234') {
      console.log('Login bem-sucedido:', formData)
      // Aqui você redirecionaria o usuário ou emitiria um evento de sucesso
    } else {
      generalError.value = 'Credenciais inválidas. Por favor, tente novamente.'
    }
    isLoading.value = false
  }, 2000)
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

.btn-acessar {
  background-color: #007bff;
  border-color: #007bff;
  color: #fff;
  padding: 0.75rem 1.5rem;
  font-size: 1.2rem;
  font-weight: 600;
  border-radius: 8px;
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease,
    transform 0.2s ease;
}

.btn-acessar:hover {
  background-color: #0056b3;
  border-color: #0056b3;
  transform: translateY(-2px);
}

.btn-acessar:disabled {
  background-color: #cccccc;
  border-color: #cccccc;
  cursor: not-allowed;
  transform: none;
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
