<template>
  <div class="calendar-wrapper">
    <div v-if="isLoading" class="loading-overlay">
      <div class="spinner"></div>
    </div>

    <VCalendar
      v-else
      ref="vcalendar"
      class="custom-calendar"
      :attributes="attributes"
      :masks="{ title: 'MMMM [de] YYYY' }"
      is-expanded
      borderless
      transparent
      title-position="center"
    >
      <template #header-left-button>
        <button class="nav-button" @click="vcalendar.movePrev()" aria-label="Mês anterior">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
            class="bi bi-chevron-left" viewBox="0 0 16 16">
            <path fill-rule="evenodd"
              d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z" />
          </svg>
        </button>
      </template>

      <template #header-right-button>
        <button class="nav-button" @click="vcalendar.moveNext()" aria-label="Próximo mês">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
            class="bi bi-chevron-right" viewBox="0 0 16 16">
            <path fill-rule="evenodd"
              d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z" />
          </svg>
        </button>
      </template>
    </VCalendar>


    <div class="calendar-legend">
      <span class="legend-dot" style="background-color: var(--event-blue)"></span> Entrega
      <span class="legend-dot" style="background-color: var(--event-green)"></span> Pagamento
      <span class="legend-dot" style="background-color: var(--event-orange)"></span> Reunião
      <span class="legend-dot" style="background-color: #f1c40f"></span> Vencimento
    </div>
  </div>
</template>


<script>
import 'v-calendar/dist/style.css'

export default {
  data() {
    return {
      isLoading: true,
      events: [],
    }
  },

  computed: {
    attributes() {
      return [
        {
          key: 'today',
          highlight: {
            color: 'teal',
            fillMode: 'outline',
            style: { borderWidth: '2px' },
            contentClass: 'pulsing-today',
          },
          dates: new Date(),
        },
        ...this.events.map((event) => ({
          key: event.id,
          bar: {
    color: event.color,
    class: 'animated-bar',
    label: event.description
},

          dates: event.dates,
          popover: { label: event.description, visibility: 'hover', hideIndicator: true },
          customData: event,
        })),
      ]
    },
  },

  mounted() {
    setTimeout(() => {
      this.events = [
        {
          id: 1,
          description: 'Vencimento do Contrato A',
          dates: new Date(2025, 8, 15),
          color: 'blue',
        },
        {
          id: 2,
          description: 'Pagamento para Empresa C',
          dates: new Date(2025, 8, 22),
          color: 'green',
        },
        {
          id: 3,
          description: 'Reunião de Alinhamento',
          dates: new Date(2025, 8, 22),
          color: 'orange',
        },
      ]
      this.isLoading = false
    }, 1500)
  },
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');

:root {
  --font-family: 'Poppins', sans-serif;
  --bg-primary: #15243b;
  --bg-secondary: #0d1a2e;
  --border-color: #2c3e50;
  --text-primary: #e0e0e0;
  --text-secondary: #bdc3c7;
  --text-muted: #7f8c8d;
  --accent-color: #7ac1bd;
  --accent-glow: rgba(122, 193, 189, 0.4);
  --event-blue: #3498db;
  --event-green: #1abc9c;
  --event-orange: #f39c12;
  --smooth-easing: cubic-bezier(0.25, 0.1, 0.25, 1);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(15px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%,
  100% {
    box-shadow: 0 0 10px var(--accent-glow);
  }

  50% {
    box-shadow: 0 0 20px var(--accent-glow);
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes slideIn {
  from {
    width: 0%;
    opacity: 0;
  }

  to {
    width: 100%;
    opacity: 1;
  }
}

.calendar-wrapper {
  position: relative;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: fadeIn 0.8s var(--smooth-easing);
}

.loading-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(21, 36, 59, 0.8);
  border-radius: 16px;
  z-index: 10;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid var(--border-color);
  border-top-color: var(--accent-color);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.vc-container.custom-calendar {
  --vc-bg: transparent;
  --vc-content-color: var(--text-primary);
  --vc-header-font-weight: 600;
  --vc-header-font-size: 18px;
  --vc-weekday-color: var(--text-muted);
  --vc-day-color: var(--text-secondary);
  --vc-border: var(--border-color);
  --vc-font-family: var(--font-family);
  --vc-teal-500: var(--accent-color);

  background-color: var(--bg-primary);
  padding: 1.5rem;
  border-radius: 16px;
  border: none;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.nav-button {
  background: transparent;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s var(--smooth-easing);
}

.nav-button:hover {
  background-color: var(--border-color);
  color: #ffffff;
  transform: scale(1.1);
}

.vc-weekday {
  padding-bottom: 1rem;
  font-size: 14px;
  text-transform: capitalize;
  font-weight: 500;
}

.vc-day {
  position: relative;
  min-height: 40px;
  padding: 30px;
  border: 1px solid var(--border-color);
  box-sizing: border-box;
  color: #ffffff;
  transition: all 0.3s var(--smooth-easing);
}

.vc-day:focus-within {
  box-shadow: none !important;
}

.vc-day::before {
  content: '';
  position: absolute;
  inset: 2px;
  border-radius: 8px;
  border: 2px solid transparent;
  transition: border-color 0.3s var(--smooth-easing);
}

.vc-day:hover::before {
  border-color: var(--accent-glow);
}

.vc-day .vc-day-content:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.vc-day .pulsing-today {
  border-color: var(--accent-color);
  box-shadow: 0 0 10px var(--accent-glow);
  animation: pulse 2.5s infinite;
}

.vc-bar {
  height: 24px;
  border-radius: 6px;
  text-align: left;
  padding: 2px 8px;
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 4px;
  transition: transform 0.3s var(--smooth-easing);
}

.vc-bar:hover {
  transform: scale(1.03);
}

.vc-bar[data-color='blue'] {
  background-color: var(--event-blue) !important;
}

.vc-bar[data-color='green'] {
  background-color: var(--event-green) !important;
}

.vc-bar[data-color='orange'] {
  background-color: var(--event-orange) !important;
}

.animated-bar {
  animation: slideIn 0.5s var(--smooth-easing);
}

.vc-popover-content-wrapper {
  background-color: var(--bg-secondary) !important;
  border: 1px solid var(--border-color) !important;
  border-radius: 8px !important;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.4) !important;
  animation: fadeInUp 0.3s;
}

.vc-popover-content {
  font-family: var(--font-family) !important;
  color: var(--text-primary) !important;
}

.calendar-legend {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-top: 1rem;
  width: 100%;
  max-width: 900px;
  text-align: center;
  font-family: var(--font-family);
  color: var(--text-secondary);
  font-size: 15px;
  letter-spacing: 0.3px;
}


.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 6px;
  transform: translateY(1px);
}

.vc-bar {
  height: auto;
  border-radius: 6px;
  text-align: center; /* centraliza o texto */
  padding: 6px 10px;
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 4px;
  transition: transform 0.3s var(--smooth-easing);
}

.vc-bar:hover {
  transform: scale(1.05);
  opacity: 0.9;
}

.vc-bar[data-color='blue'] {
  background-color: var(--event-blue) !important;
}
.vc-bar[data-color='green'] {
  background-color: var(--event-green) !important;
}
.vc-bar[data-color='orange'] {
  background-color: var(--event-orange) !important;
}
.vc-bar[data-color='yellow'] {
  background-color: #f1c40f !important;
  color: #222 !important;
}


</style>
