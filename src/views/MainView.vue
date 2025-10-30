<template>
  <div class="gradient-bg text-white min-vh-100">
    <NavBar />

    <div class="container py-5 content-wrapper">
      <h3 class="fw-semibold mb-4">Dashboard</h3>

      <!-- CARDS -->
      <div class="row g-4 mb-4">
        <div
          v-for="(item, index) in cards"
          :key="index"
          class="col-6 col-md-4 col-lg-2"
        >
          <div class="metric-card p-3 text-center h-100">
            <h6 class="text-light mb-2">{{ item.titulo }}</h6>
            <h3
              class="fw-bold"
              :class="{ 'text-info': item.tipo === 'valor', 'text-warning': item.tipo === 'alerta' }"
            >
              {{ item.valor }}
            </h3>
          </div>
        </div>
      </div>

      <!-- CONTEÚDO PRINCIPAL -->
      <div class="row g-4">
        <!-- CALENDÁRIO -->
        <div class="col-md-6">
          <div class="metric-card p-4">
            <h6 class="mb-3">Agenda</h6>

            <v-calendar
              is-dark
              :attributes="eventos"
              :masks="{ title: 'MMMM YYYY' }"
              class="calendar-custom"
            />

            <div class="mt-3 small text-light">
              <span class="me-3"><span class="dot resumo"></span> Reunião</span>
              <span class="me-3"><span class="dot vencimento"></span> Vencimento</span>
              <span class="me-3"><span class="dot entrega"></span> Entrega</span>
              <span><span class="dot pagamento"></span> Pagamento</span>
            </div>
          </div>
        </div>

        <!-- GRÁFICO -->
        <div class="col-md-6">
          <div class="metric-card p-4">
            <h6 class="mb-3">Contratos por Mês</h6>
            <BarChartComponent :labels="graficoLabels" :values="graficoValues" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import BarChartComponent from '@/components/dashboard/BarChartComponent.vue'

export default {
  name: 'MainView',
  components: {
    NavBar,
    BarChartComponent,
  },
  data() {
    return {
      cards: [
        { titulo: 'Contratos Totais', valor: 12 },
        { titulo: 'Propostas em Análise', valor: 5 },
        { titulo: 'Documentos em Análise', valor: 5 },
        { titulo: 'Valor Total', valor: 'R$ 250.000', tipo: 'valor' },
        { titulo: 'Valor Médio', valor: 'R$ 20.000', tipo: 'valor' },
        { titulo: 'Contratos a Vencer', valor: 4, tipo: 'alerta' },
      ],
      graficoLabels: ['Jan','Fev','Mar','Abr','Mai','Jun','Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
      graficoValues: [33, 50, 60, 80, 40, 55, 70, 30, 20, 15, 22, 60],
      eventos: [
        {
          key: 1,
          highlight: { color: '#26a199' },
          dates: new Date(2025, 9, 18),
          popover: { label: 'Reunião' },
        },
        {
          key: 2,
          highlight: { color: '#e8a317' },
          dates: new Date(2025, 9, 20),
          popover: { label: 'Entrega' },
        },
        {
          key: 3,
          highlight: { color: '#4caf50' },
          dates: new Date(2025, 9, 25),
          popover: { label: 'Pagamento' },
        },
      ],
    }
  },
}
</script>

<style scoped>
.gradient-bg {
  background: linear-gradient(-150deg, #101729 0%, #15243b 30%, #173548 70%, #1a4458 85%, #26a199 100%);
  min-height: 100vh;
  min-width: 100vw;
  overflow-x: hidden;
}

.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
}

.metric-card {
  background-color: #1c2b3b;
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
}

/* ---- CALENDÁRIO ---- */
.calendar-custom {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
}

/* Cabeçalho do calendário */
:deep(.vc-header) {
  background-color: #162433;
  color: #ffffff !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

:deep(.vc-title) {
  color: #ffffff !important;
  font-weight: 600;
}

:deep(.vc-arrow) {
  color: #ffffff !important;
}

:deep(.vc-weekday) {
  color: #d0d0d0 !important;
}

/* Fundo dos dias */
:deep(.vc-day-content) {
  color: #ffffff !important;
}

::v-deep(.vc-arrow) {
  background-color: #1c2b3b !important;
  color: #ffffff !important;
  border: none !important;
}
::v-deep(.vc-header) {
  background-color: #15243b !important;
}

/* ---- LEGENDA ---- */
.dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 5px;
}
.resumo { background-color: #26a199; }
.vencimento { background-color: #e8a317; }
.entrega { background-color: #17a2b8; }
.pagamento { background-color: #4caf50; }

.metric-card > .bar-wrapper {
  height: 250px;
}

.metric-card {
  background-color: #1c2b3b;
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.calendar-custom {
  width: 85%;
  max-width: 400px;
  margin: 0 auto;
  border-radius: 12px;
  overflow: hidden;
}

.metric-card h6 {
  align-self: flex-start;
  margin-bottom: 15px;
}
.metric-card .small {
  align-self: flex-start;
  margin-top: 15px;
}
</style>
