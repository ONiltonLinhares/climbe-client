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
            <div class="stat-label">Documentos em Análise</div>
            <div class="stat-number">5</div>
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
          <BarChart title="Contratos por Mês" :data="chartData" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import NavBar from '@/components/NavBar.vue'
import DashbordCalendar from '@/components/dashbord/DashbordCalendar.vue'
import BarChart from '@/components/dashbord/BarChart.vue'

const chartData = ref([
  { name: 'Jul', value: 40 },
  { name: 'Ago', value: 50 },
  { name: 'Set', value: 62 },
  { name: 'Out', value: 30 },
  { name: 'Nov', value: 18 },
  { name: 'Dez', value: 12 }
])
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
