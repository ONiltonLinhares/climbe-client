<template>
  <div class="calendar-wrapper">
    <div v-if="isLoading" class="loading-overlay">
      <div class="spinner"></div>
    </div>

    <FullCalendar v-else ref="calendar" :options="calendarOptions" class="custom-calendar" />

    <div class="calendar-legend">
      <span class="legend-dot" style="background-color: var(--event-blue)"></span> Entrega
      <span class="legend-dot" style="background-color: var(--event-green)"></span> Pagamento
      <span class="legend-dot" style="background-color: var(--event-orange)"></span> Reunião
      <span class="legend-dot" style="background-color: #f1c40f"></span> Vencimento
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'

const isLoading = ref(true)
const events = ref([])

const calendarOptions = ref({
  plugins: [dayGridPlugin, interactionPlugin],
  initialView: 'dayGridMonth',
  headerToolbar: {
    left: 'prev,next today',
    center: '',
    right: 'title',
  },
  locale: 'pt-br',
  events: (fetchInfo, successCallback, failureCallback) => {
    fetch('/api/eventos')
      .then((res) => res.json())
      .then((data) => successCallback(data))
      .catch((err) => failureCallback(err))
  },
  eventDidMount: (info) => {
    info.el.classList.add('animated-bar')
  },
  eventDisplay: 'block',
  eventTimeFormat: { hour: '2-digit', minute: '2-digit', hour12: false },
  dayMaxEventRows: 3,
})

onMounted(() => {
  setTimeout(() => {
    events.value = [
      { title: 'Entrega de Produto', start: '2025-09-10', color: 'var(--event-blue)' },
      { title: 'Pagamento Empresa C', start: '2025-09-15', color: 'var(--event-green)' },
      { title: 'Reunião de Alinhamento', start: '2025-09-22', color: 'var(--event-orange)' },
      { title: 'Vencimento do Contrato A', start: '2025-09-28', color: '#f1c40f' },
    ]

    calendarOptions.value.events = events.value
    isLoading.value = false
  }, 1500)
})
</script>
|

<style>
:root {
  --font-family: 'Poppins', sans-serif;
  --bg-primary: #15243b;
  --bg-secondary: #0d1a2e;
  --border-color: #2c3e50;
  --accent-color: #7ac1bd;
  --accent-glow: rgba(122, 193, 189, 0.4);
  --event-blue: #3498db;
  --event-green: #1abc9c;
  --event-orange: #f39c12;
  --event-yellow: #f1c40f;
  --text-primary: #e0e0e0;
  --text-secondary: #bdc3c7;
}
</style>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');

:root {
  --font-family: 'Poppins', sans-serif;
  --bg-primary: #15243b;
  --bg-secondary: #0d1a2e;
  --border-color: #2c3e50;
  --text-primary: #e0e0e0;
  --text-secondary: #bdc3c7;
  --accent-color: #7ac1bd;
  --accent-glow: rgba(122, 193, 189, 0.4);
  --event-blue: #3498db;
  --event-green: #1abc9c;
  --event-orange: #f39c12;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.calendar-wrapper {
  position: relative;
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: fadeIn 0.8s ease-in-out;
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

.custom-calendar {
  background-color: var(--bg-primary);
  height: 700px;
  padding: 1.5rem;
  border-radius: 16px;
  border: none;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  color: var(--text-primary);
  font-family: var(--font-family);
  width: 70%;
  color: var(--text-primary);
}

.fc .fc-toolbar-title {
  color: var(--text-primary);
  font-weight: 600;
}

.fc .fc-button {
  background: transparent;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  border-radius: 50%;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.fc .fc-button:hover {
  background-color: var(--border-color);
  color: #fff;
  transform: scale(1.1);
}

.fc-daygrid-day-frame {
  padding: 10px;
}

.fc-daygrid-day {
  border-color: var(--border-color);
}

.fc-daygrid-day-number {
  color: var(--text-secondary);
  font-size: 1rem;
  text-decoration: none;
}

.fc-daygrid-day-number:visited {
  color: var(--text-primary) !important;
}

.fc-daygrid-day-number:hover {
  color: var(--accent-color) !important;
}

.fc-event {
  border: none;
  border-radius: 6px;
  padding: 6px 10px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: transform 0.3s ease;
}

.fc-event:hover {
  transform: scale(1.03);
}

.animated-bar {
  animation: slideIn 0.4s ease;
}

.calendar-legend {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1rem;
  color: var(--text-primary);
  font-size: 15px;
  letter-spacing: 1px;
  font-family: var(--font-family);
  vertical-align: middle;
  line-height: 1;
}

.calendar-legend .legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
  margin-right: -6px;
  vertical-align: middle;
}
</style>
