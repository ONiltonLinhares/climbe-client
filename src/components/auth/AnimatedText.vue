<template>
  <div class="animated-text">
    <h1 class="typewriter-text">
      <span>{{ displayedText }}</span>
      <span class="cursor" :class="{ 'is-typing': isTyping }">|</span>
    </h1>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'


const phrases = [
  'A melhor empresa\nprecisa dos\nmelhores orientadores.',
  'Inovação e estratégia\npara o seu negócio\ncrescer.',
  'Junte-se aos líderes\ne transforme\no seu futuro.',
]


const typingSpeed = 100
const deletingSpeed = 50
const pauseDuration = 2000

const displayedText = ref('')
const phraseIndex = ref(0)
const isTyping = ref(true)

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const typewriterEffect = async () => {
  while (true) {
    const currentPhrase = phrases[phraseIndex.value]

    isTyping.value = true
    for (let i = 0; i < currentPhrase.length; i++) {
      displayedText.value += currentPhrase[i]
      await sleep(typingSpeed)
    }

    isTyping.value = false
    await sleep(pauseDuration)

    isTyping.value = true
    for (let i = currentPhrase.length; i > 0; i--) {
      displayedText.value = displayedText.value.slice(0, -1)
      await sleep(deletingSpeed)
    }

    isTyping.value = false
    await sleep(500)

    phraseIndex.value = (phraseIndex.value + 1) % phrases.length
  }
}

onMounted(() => {
  typewriterEffect()
})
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
  white-space: pre-wrap;
  display: inline;
}

.cursor {
  color: #7ac1bd;
  opacity: 1;
  animation: blink 0.7s infinite;
}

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
