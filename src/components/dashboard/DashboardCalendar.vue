<template>
  <div class="calendar-wrapper">
    <div v-if="loading" class="loading-overlay">
      <div class="spinner"></div>
    </div>

    <FullCalendar
      v-else
      :options="options"
      class="custom-calendar"
    />

    <div class="calendar-legend mt-3">
      <span class="legend-dot" style="background-color: var(--event-blue)"></span> Entrega
      <span class="legend-dot" style="background-color: var(--event-green)"></span> Pagamento
      <span class="legend-dot" style="background-color: var(--event-orange)"></span> Reunião
      <span class="legend-dot" style="background-color: #f1c40f"></span> Vencimento
    </div>
  </div>
</template>

<script>
import FullCalendar from "@fullcalendar/vue3";

export default {
  name: "DashboardCalendar",
  components: { FullCalendar },
  props: {
    loading: Boolean,
    options: Object
  }
};
</script>

<style scoped>
.calendar-wrapper {
  position: relative;
  width: 100%;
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
  height: 600px;
  padding: 1rem;
  border-radius: 16px;
  color: var(--text-primary);
}

.calendar-legend {
  display: flex;
  gap: 0.8rem;
  margin-top: 1rem;
  color: var(--text-primary);
  font-size: 0.9rem;
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}
</style>

<style>
:root {
  --event-blue: #3498db;
  --event-green: #1abc9c;
  --event-orange: #f39c12;
  --event-yellow: #f1c40f;
  --text-primary: #e0e0e0;
  --border-color: #2c3e50;
  --accent-color: #7ac1bd;
  --bg-primary: #15243b;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
