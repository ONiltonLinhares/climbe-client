<template>
  <div class="main-container text-white">
    <nav-bar></nav-bar>

    <div class="dashboard-content container-fluid px-4">
      <h2 class="dashboard-title mb-4">Dashboard</h2>

      <!-- Cards superiores -->
      <div class="row g-3 mb-5">
        <div class="col-md-4">
          <div class="stat-card">
            <div class="stat-label">Contratos Totais</div>
            <div class="stat-number">12</div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-card">
            <div class="stat-label">Propostas em Análise</div>
            <div class="stat-number">5</div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-card">
            <div class="stat-label">Placeholder</div>
            <div class="stat-number invisible">0</div>
          </div>
        </div>
      </div>

      <!-- Cards do meio -->
      <div class="row g-3 mb-5">
        <div class="col-md-4">
          <div class="stat-card">
            <div class="stat-label">Valor Total</div>
            <div class="stat-value">R$ 250.000</div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-card">
            <div class="stat-label">Valor Médio</div>
            <div class="stat-value">R$ 20.000</div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-card">
            <div class="stat-label">Contratos a Vencer</div>
            <div class="stat-number text-warning">4</div>
          </div>
        </div>
      </div>

      <div class="row g-4">
        <!-- Calendário -->
        <div class="col-lg-4 col-12">
          <DashbordCalendar />
        </div>

        <!-- Gráfico -->
        <div class="col-lg-8 col-12">
          <div class="chart-card">
            <h5 class="chart-title">Contratos por Mês</h5>
            <div class="chart-container">
              <div class="chart-y-axis">
                <div
                  v-for="value in yAxisValues"
                  :key="value"
                  class="y-label"
                >
                  {{ value }}
                </div>
              </div>
              <div class="chart-bars">
                <div
                  v-for="month in chartData"
                  :key="month.name"
                  class="bar-container"
                >
                  <div
                    class="chart-bar"
                    :style="{ height: calculateBarHeight(month.value) + 'px' }"
                  ></div>
                  <div class="bar-label">{{ month.name }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import NavBar from '@/components/NavBar.vue'
import DashbordCalendar from '@/components/dashbord/DashbordCalendar.vue'

const chartData = ref([
  { name: 'Jul', value: 40 },
  { name: 'Ago', value: 50 },
  { name: 'Set', value: 62 },
  { name: 'Out', value: 30 },
  { name: 'Nov', value: 18 },
  { name: 'Dez', value: 12 }
])

const maxValue = computed(() => Math.max(...chartData.value.map(item => item.value)))

const yAxisValues = computed(() => {
  const max = maxValue.value

  const roundedMax = Math.ceil(max / 10) * 10
  const step = roundedMax / 7
  const values = []

  for (let i = 7; i >= 0; i--) {
    values.push(Math.round(step * i))
  }

  return values
})

const calculateBarHeight = (value) => {
  const maxHeight = 180
  const scaleMax = Math.max(...yAxisValues.value)
  return (value / scaleMax) * maxHeight
}

</script>

<style scoped>
.main-container {
  margin: 0;
  min-height: 100vh;
  min-width: 100vw;
  overflow-x: hidden;
  background: linear-gradient(
    -150deg,
    #101729 0%,
    #15243b 30%,
    #173548 70%,
    #1a4458 85%,
    #26a199 100%
  );
}

.dashboard-content {
  margin-top: 80px;
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
}

.dashboard-title {
  font-size: 2rem;
  font-weight: 500;
  margin-bottom: 2rem;
}

/* Cards de estatísticas */
.stat-card {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1.5rem;
  height: 120px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.stat-label {
  font-size: 0.9rem;
  color: #b0b8c4;
  margin-bottom: 0.5rem;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 600;
  color: white;
}

.stat-value {
  font-size: 2rem;
  font-weight: 600;
  color: #26a199;
}

/* Calendário */
.calendar-card {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  height: 100%;
}

/* Gráfico */
.chart-card {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 0.5rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  height: 100%;
}

.chart-title {
  margin-bottom: 0.2rem;
  font-size: 1.2rem;
  font-weight: 500;
}

.chart-container {
  display: flex;
  flex: 1;
  gap: 0.5rem;
  align-items: flex-end;
}

.chart-y-axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 30px;
  padding-right: 2px;
  margin-bottom: 0;
  height: 100%;
}

.y-label {
  font-size: 0.8rem;
  color: #b0b8c4;
  text-align: right;
  line-height: 1;
}

.chart-bars {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;
  padding-bottom: 0;
  position: relative;
  height: 100%;
}

.chart-bars::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: rgba(255, 255, 255, 0.2);
}

.bar-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  justify-content: flex-end;
}

.chart-bar {
  width: 100%;
  background: linear-gradient(to top, #1ba5a0, #26a199, #4ecdc4);
  border-radius: 4px 4px 0 0;
  min-height: 3px;
  transition: all 0.3s ease;
}

.chart-bar:hover {
  filter: brightness(1.2);
  transform: scaleY(1.05);
}

.bar-label {
  font-size: 0.8rem;
  color: #b0b8c4;
  text-align: center;
}

/* Responsividade */
@media (max-width: 768px) {
  .dashboard-content {
    padding: 0 1rem;
  }

  .stat-number {
    font-size: 2rem;
  }

  .stat-value {
    font-size: 1.5rem;
  }

  .chart-container {
    height: 220px;
  }

  .legend-item {
    font-size: 0.7rem;
  }
}
</style>
