<template>
  <div>
    <GoogleLogin :callback="handleLoginSuccess" prompt />
  </div>
</template>

<script>
import { GoogleLogin } from 'vue3-google-login';
import { jwtDecode } from 'jwt-decode';

export default {
  components: {
    GoogleLogin,
  },
  emits: ['loginSuccess'],

  methods: {
    // Função responsável pelo login e resposta do google
    handleLoginSuccess(response) {
      console.log('Resposta do Google recebida:', response);

      if (response?.credential) {
        try {
          const userData = jwtDecode(response.credential);
          console.log('Login com Google bem-sucedido:', userData);
          this.$emit('loginSuccess', userData);
        } catch (error) {
          console.error('Falha ao decodificar JWT:', error);
        }
      }
    },
  },
};
</script>
<style scoped>
.btn-google-custom {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 0.65rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  color: #333;
  background-color: #fff;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  cursor: pointer;
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease;
}

.btn-google-custom:hover {
  background-color: #f7f7f7;
  border-color: #ccc;
}

.btn-google-custom:active {
  background-color: #f0f0f0;
}

.google-logo {
  width: 20px;
  height: 20px;
  margin-right: 12px;
}
</style>
