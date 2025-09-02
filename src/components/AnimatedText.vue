<template>
  <div class="animated-text">
    <h1 class="typewriter-text">
      <span>{{ displayedText }}</span>
      <span class="cursor" :class="{ 'is-typing': isTyping }">|</span>
    </h1>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

// --- CONFIGURAÇÕES ---
// Adicione ou remova as frases que desejar aqui.
// Use '\n' para criar quebras de linha.
const phrases = [
  "A melhor empresa\nprecisa dos\nmelhores orientadores.",
  "Inovação e estratégia\npara o seu negócio\ncrescer.",
  "Junte-se aos líderes\ne transforme\no seu futuro."
];

// Ajuste as velocidades da animação (em milissegundos).
const typingSpeed = 100; // Velocidade de digitação
const deletingSpeed = 50;  // Velocidade para apagar
const pauseDuration = 2000; // Pausa antes de começar a apagar

// --- LÓGICA DA ANIMAÇÃO ---
const displayedText = ref('');
const phraseIndex = ref(0);
const isTyping = ref(true); // Controla a animação do cursor

// Função utilitária para criar uma pausa
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Função principal que orquestra o efeito
const typewriterEffect = async () => {
  while (true) {
    const currentPhrase = phrases[phraseIndex.value];

    // Fase de Digitação
    isTyping.value = true;
    for (let i = 0; i < currentPhrase.length; i++) {
      displayedText.value += currentPhrase[i];
      await sleep(typingSpeed);
    }

    // Pausa
    isTyping.value = false; // Cursor para de piscar e fica sólido
    await sleep(pauseDuration);

    // Fase de Apagar
    isTyping.value = true;
    for (let i = currentPhrase.length; i > 0; i--) {
      displayedText.value = displayedText.value.slice(0, -1);
      await sleep(deletingSpeed);
    }

    // Pausa curta antes de começar a próxima frase
    isTyping.value = false;
    await sleep(500);

    // Avança para a próxima frase, voltando ao início se chegar ao fim
    phraseIndex.value = (phraseIndex.value + 1) % phrases.length;
  }
};

// Inicia o efeito quando o componente é montado no DOM
onMounted(() => {
  typewriterEffect();
});

</script>

<style scoped>
.animated-text {
  color: #fff;
  font-size: 2.8rem;
  font-weight: 700;
  line-height: 1.3;
  position: relative;
  text-align: left;
}

.typewriter-text {
  /* Essencial para que o \n no JavaScript crie quebras de linha */
  white-space: pre-wrap;
  display: inline;
  /* Garante que o container se ajuste ao texto */
}

/* Cursor de digitação */
.cursor {
  color: #007bff;
  opacity: 1;
  /* Animação de piscar */
  animation: blink 0.7s infinite;
}

/* Faz o cursor parar de piscar durante a pausa */
.cursor.is-typing {
  animation: none;
}

@keyframes blink {
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
}

/* Responsividade */
@media (max-width: 992px) {
  .animated-text {
    font-size: 2.2rem;
    text-align: center;
  }
}

@media (max-width: 576px) {
  .animated-text {
    font-size: 1.8rem;
  }
}
</style>
