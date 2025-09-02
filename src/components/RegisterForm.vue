<template>
  <div class="register-form-container">
    <form @submit.prevent class="login-form" novalidate>
      <img src="/public/img/climbe-logo.png" alt="Climb Logo" class="brand-logo mb-4" />
      <h2 class="form-title mb-4">Criar Acesso.</h2>

      <div class="form-group mb-3">
        <input type="text" class="form-control" id="floatingName" placeholder=" " required />
        <label for="floatingName"> Nome completo</label>
      </div>

      <div class="form-group mb-3">
        <input type="email" class="form-control" id="floatingEmail" placeholder=" " required />
        <label for="floatingEmail">Digite seu email</label>
      </div>

      <div class="form-group mb-4">
        <input
          type="password"
          class="form-control"
          id="floatingPassword"
          placeholder=" "
          required
        />
        <label for="floatingPassword">Digite uma senha</label>
      </div>

      <button type="submit" class="w-100 btn btn-acessar">SOLICITAR ACESSO</button>

      <div class="text-center mt-4 register-link">
        <p>Já possui uma conta?</p>
        <a href="#" @click.prevent="emit('showRegister')" class="text-decoration-none"
          >Clique aqui</a
        >
      </div>
    </form>
  </div>
</template>

<script setup>
// Define o evento que este componente pode emitir
const emit = defineEmits(['showRegister'])
</script>

<style scoped>
/* Você pode copiar os mesmos estilos do seu LoginForm.vue aqui */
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
</style>
