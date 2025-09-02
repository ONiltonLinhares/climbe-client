<template>
  <div class="login-page-wrapper">
    <video autoplay muted loop playsinline class="background-video">
      <source src="/public/video/climbeVideo.mp4" type="video/mp4" />
      Seu navegador não suporta vídeos HTML5.
    </video>
    <div class="overlay"></div>

    <Transition name="fade" appear>
      <div class="content-container">
        <div class="form-column">
          <LoginForm v-if="activeForm === 'login'" @showRegister="changeToRegister" />
          <RegisterForm v-else @showRegister="changeToLogin" />
        </div>

        <div class="divider"></div>

        <div class="text-column">
          <AnimatedText />
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import LoginForm from '@/components/auth/LoginForm.vue'
import AnimatedText from '@/components/auth/AnimatedText.vue'
import RegisterForm from '@/components/auth/RegisterForm.vue'

import { ref } from 'vue'
const activeForm = ref('login')

function changeToRegister() {
  activeForm.value = 'register'
}
function changeToLogin() {
  activeForm.value = 'login'
}
</script>

<style scoped>
/* Transição inicial do container */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.8s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Estrutura principal da página */
.login-page-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

/* Vídeo de fundo */
.background-video {
  position: absolute;
  top: 50%;
  left: 50%;
  min-width: 100%;
  min-height: 100%;
  width: auto;
  height: auto;
  z-index: -2;
  transform: translate(-50%, -50%);
  background-size: cover;
  filter: brightness(0.6) blur(3px);
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.4);
  z-index: -1;
}

/* Container do conteúdo (card de vidro) */
.content-container {
  display: flex;
  max-width: 1200px;
  width: 90%;
  background-color: rgba(255, 255, 255, 0.15);
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10px);
  padding: 30px;
  gap: 0;
  align-items: center;
}

/* ===================================== */
/* ESTILO DA DIVISÓRIA ATUALIZADO AQUI */
/* ===================================== */
/* ESTILO DA DIVISÓRIA FUTURISTA */
.divider {
  width: 2px;
  align-self: stretch;
  margin: 0 30px;
  border-radius: 2px;
  background: rgba(0, 212, 255, 0.2);
  /* Linha de base mais sutil, quase transparente */
  box-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
  /* Um brilho suave e constante */

  /* Essencial para posicionar o feixe de luz (::after) dentro da divisória */
  position: relative;

  /* Esconde o feixe de luz quando ele sai dos limites da linha */
  overflow: hidden;
}

/* O "Feixe de Luz" que vai ser animado */
.divider::after {
  content: '';
  /* Pseudo-elementos precisam disso para existir */
  position: absolute;
  top: -10%;
  /* Começa um pouco acima do topo */
  left: -50%;
  /* Centraliza o feixe na linha */
  width: 200%;
  /* Mais largo que a linha para um brilho suave dos lados */
  height: 20px;
  /* Altura do feixe de luz */

  /* O gradiente que cria o feixe de luz azul claro */
  background: linear-gradient(
    to bottom,
    transparent,
    rgb(122, 193, 189),
    /* Azul bem claro e brilhante (light blue) */ transparent
  );

  /* A animação que fará o feixe descer */
  animation: scan-line 3s infinite linear;
}

/* ===================================== */

/* KEYFRAMES DA ANIMAÇÃO "SCAN-LINE" */
@keyframes scan-line {
  0% {
    top: -10%;
    /* Começa acima */
  }

  100% {
    top: 110%;
    /* Termina totalmente abaixo, garantindo um ciclo suave */
  }
}

/* ===================================== */

/* Colunas */
.form-column {
  flex: 1;
  min-width: 300px;
}

.text-column {
  flex: 1.5;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* KEYFRAMES DA ANIMAÇÃO ADICIONADOS AQUI */
@keyframes pulse-glow {
  0% {
    box-shadow:
      0 0 5px #00d4ff,
      0 0 10px #00d4ff,
      0 0 15px rgba(0, 212, 255, 0.5);
  }

  50% {
    box-shadow:
      0 0 10px #00d4ff,
      0 0 20px #00d4ff,
      0 0 30px rgba(0, 212, 255, 0.7);
  }

  100% {
    box-shadow:
      0 0 5px #00d4ff,
      0 0 10px #00d4ff,
      0 0 15px rgba(0, 212, 255, 0.5);
  }
}

/* Media Queries para Responsividade */
@media (max-width: 992px) {
  .content-container {
    flex-direction: column;
    padding: 20px;
  }

  .divider {
    width: 80%;
    height: 2px;
    margin: 30px 0;
  }
}

@media (max-width: 576px) {
  .content-container {
    width: 95%;
    padding: 15px;
  }

  .form-column {
    min-width: unset;
  }
}
</style>
