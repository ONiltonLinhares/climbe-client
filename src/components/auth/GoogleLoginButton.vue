<template>
  <div>
    <GoogleLogin :callback="handleLoginSuccess" prompt />
  </div>
</template>

<script setup>
import { GoogleLogin } from 'vue3-google-login'
import { jwtDecode } from 'jwt-decode'

const emit = defineEmits(['loginSuccess'])

// AJUSTE: A constante 'callback' foi transformada em uma função declarada 'handleLoginSuccess'
function handleLoginSuccess(response) {
  console.log('Resposta do Google recebida:', response)

  if (response?.credential) {
    try {
      const userData = jwtDecode(response.credential)
      console.log('Login com Google bem-sucedido:', userData)

      // Emite o evento 'loginSuccess' e envia os dados do usuário junto
      emit('loginSuccess', userData)
    } catch (error) {
      console.error('Falha ao decodificar JWT:', error)
    }
  }
}
</script>
<style scoped>
.btn-google-custom {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  /* Ocupa toda a largura disponível no formulário */
  padding: 0.65rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  color: #333;
  /* Cor do texto escura */
  background-color: #fff;
  /* Fundo branco */
  border: 1px solid #d9d9d9;
  /* Borda sutil */
  border-radius: 8px;
  /* Mesma borda dos outros elementos */
  cursor: pointer;
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease;
}

.btn-google-custom:hover {
  background-color: #f7f7f7;
  border-color: #ccc;
}

.google-logo {
  width: 20px;
  height: 20px;
  margin-right: 12px;
}
</style>
