<template>
  <div class="animated-text">
    <h1 class="typewriter-text">
      <span>{{ displayedText }}</span>
      <span class="cursor" :class="{ 'is-typing': isTyping }">|</span>
    </h1>
  </div>
</template>

<script>
export default {
  data() {
    return {
      phrases: [
        'A melhor empresa\nprecisa dos\nmelhores orientadores.',
        'Inovação e estratégia\npara o seu negócio\ncrescer.',
        'Junte-se aos líderes\ne transforme\no seu futuro.',
      ],
      typingSpeed: 100,
      deletingSpeed: 50,
      pauseDuration: 2000,
      displayedText: '',
      phraseIndex: 0,
      isTyping: true,
    }
  },

  methods: {
    sleep(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms))
    },

    async typewriterEffect() {
      while (true) {
        const currentPhrase = this.phrases[this.phraseIndex]

        this.isTyping = true
        for (let i = 0; i < currentPhrase.length; i++) {
          this.displayedText += currentPhrase[i]
          await this.sleep(this.typingSpeed)
        }

        this.isTyping = false
        await this.sleep(this.pauseDuration)

        this.isTyping = true
        for (let i = currentPhrase.length; i > 0; i--) {
          this.displayedText = this.displayedText.slice(0, -1)
          await this.sleep(this.deletingSpeed)
        }

        this.isTyping = false
        await this.sleep(500)

        this.phraseIndex = (this.phraseIndex + 1) % this.phrases.length
      }
    },
  },

  mounted() {
    this.typewriterEffect()
  },
}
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
