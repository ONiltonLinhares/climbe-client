<template>
  <div class="calendar-card">
    <!-- Header -->
    <div class="calendar-header">
      <button @click="prevMonth">&#8249;</button>
      <div>{{ monthNames[currentMonth] }} de {{ currentYear }}</div>
      <button @click="nextMonth">&#8250;</button>
    </div>

    <!-- Weekdays -->
    <div class="calendar-weekdays">
      <div v-for="day in weekDays" :key="day">{{ day }}</div>
    </div>

    <!-- Days -->
    <div class="calendar-days">
      <div
        v-for="(day, index) in daysInCalendar"
        :key="index"
        :class="['calendar-day', { today: isToday(day.date) }]"
      >
        <div class="day-number">{{ day.number }}</div>
        <div class="day-events">
          <span
            v-for="event in day.events"
            :key="event.title"
            class="event-dot"
            :style="{ backgroundColor: event.color }"
            :title="event.title"
          ></span>
        </div>
      </div>
    </div>

    <!-- Legend -->
    <div class="calendar-legend">
      <div v-for="event in legend" :key="event.title" class="legend-item">
        <span class="dot" :style="{ backgroundColor: event.color }"></span>
        {{ event.title }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Weekdays and Months
const weekDays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
const monthNames = [
  'Janeiro','Fevereiro','Março','Abril','Maio','Junho',
  'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'
]

// Current date
const currentDate = ref(new Date())
const currentMonth = ref(currentDate.value.getMonth())
const currentYear = ref(currentDate.value.getFullYear())

// Events and Legend
const events = ref([
  { title: 'Reunião', date: '2025-09-21', color: '#26a199' },
  { title: 'Vencimento', date: '2025-09-22', color: '#ffb74d' },
  { title: 'Entrega', date: '2025-09-23', color: '#f06292' },
  { title: 'Pagamento', date: '2025-09-25', color: '#4db6ac' }
])

const legend = ref([
  { title: 'Reunião', color: '#26a199' },
  { title: 'Vencimento', color: '#ffb74d' },
  { title: 'Entrega', color: '#f06292' },
  { title: 'Pagamento', color: '#4db6ac' }
])

// Helper functions
const daysInMonth = (month, year) => new Date(year, month + 1, 0).getDate()
const firstDayOfMonth = (month, year) => new Date(year, month, 1).getDay()

const daysInCalendar = computed(() => {
  const totalDays = daysInMonth(currentMonth.value, currentYear.value)
  const firstDay = firstDayOfMonth(currentMonth.value, currentYear.value)
  const days = []

  // Leading empty days
  for (let i = 0; i < firstDay; i++) {
    days.push({ number: '', date: null, events: [] })
  }

  // Days of the month
  for (let d = 1; d <= totalDays; d++) {
    const dateStr = `${currentYear.value}-${String(currentMonth.value + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    const dayEvents = events.value.filter(e => e.date === dateStr)
    days.push({ number: d, date: new Date(dateStr), events: dayEvents })
  }

  return days
})

// Navigation
const prevMonth = () => {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value--
  } else {
    currentMonth.value--
  }
}

const nextMonth = () => {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value++
  } else {
    currentMonth.value++
  }
}

// Check if date is today
const isToday = (date) => {
  if (!date) return false
  const today = new Date()
  return date.getDate() === today.getDate() &&
         date.getMonth() === today.getMonth() &&
         date.getFullYear() === today.getFullYear()
}
</script>

<style scoped>
.calendar-card {
  background: #1e2a3b;
  border-radius: 12px;
  padding: 1rem;
  color: white;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.calendar-header button {
  background: none;
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
}

.calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  font-weight: bold;
  color: #b0b8c4;
}

.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.3rem;
}

.calendar-day {
  min-height: 50px;
  position: relative;
  text-align: center;
}

.day-number {
  font-size: 0.9rem;
}

.today {
  background: rgba(38, 161, 153, 0.3);
  border-radius: 50%;
  width: 30px;
  height: 30px;
  line-height: 30px;
  margin: auto;
}

.day-events {
  display: flex;
  justify-content: center;
  margin-top: 2px;
  gap: 2px;
}

.event-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.calendar-legend {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  font-size: 0.8rem;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
</style>
