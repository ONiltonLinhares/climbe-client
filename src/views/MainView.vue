<template>
  <div class="gradient-bg text-white min-vh-100">
    <NavBar />

    <div class="container py-5 content-wrapper">
      <h3 class="fw-semibold mb-4">Dashboard</h3>

      <!-- CARDS -->
      <div class="row g-4 mb-4">
        <div v-for="(item, index) in cards" :key="index" class="col-6 col-md-4 col-lg-2">
          <div class="metric-card p-3 text-center h-100">
            <h6 class="text-light mb-2">{{ item.titulo }}</h6>
            <h3
              class="fw-bold"
              :class="{
                'text-info': item.tipo === 'valor',
                'text-warning': item.tipo === 'alerta',
              }"
            >
              {{ item.valor }}
            </h3>
          </div>
        </div>
      </div>

      <!-- CONTEÚDO PRINCIPAL -->
      <div class="row g-4">
        <!-- CALENDÁRIO (FullCalendar) -->
        <div class="col-md-6">
          <div class="metric-card p-4">
            <h6 class="mb-3">Agenda</h6>

            <div class="calendar-wrapper">
              <div v-if="isLoading" class="loading-overlay">
                <div class="spinner"></div>
              </div>

              <FullCalendar
                v-else
                ref="calendar"
                :options="calendarOptions"
                class="custom-calendar"
              />

              <div class="calendar-legend mt-3">
                <span class="legend-dot" style="background-color: var(--event-blue)"></span> Entrega
                <span class="legend-dot" style="background-color: var(--event-green)"></span>
                Pagamento
                <span class="legend-dot" style="background-color: var(--event-orange)"></span>
                Reunião
                <span class="legend-dot" style="background-color: #f1c40f"></span> Vencimento
              </div>
            </div>
          </div>
        </div>

        <!-- GRÁFICO -->
        <div class="col-md-6">
          <div class="metric-card p-4">
            <h6 class="mb-3">Contratos por Mês</h6>
            <BarChartComponent :labels="graficoLabels" :values="graficoValores" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import BarChartComponent from '@/components/dashboard/BarChartComponent.vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import { dashboardService } from '@/services/dashboardService'

export default {
  name: 'MainView',
  components: {
    NavBar,
    BarChartComponent,
    FullCalendar,
  },
  data() {
    return {
      isLoading: true,

      cards: [
        { titulo: 'Contratos Totais', valor: 0 },
        { titulo: 'Propostas em Análise', valor: 0 },
        { titulo: 'Documentos em Análise', valor: 0 },
        { titulo: 'Valor Total', valor: 'R$ 0,00', tipo: 'valor' },
        { titulo: 'Valor Médio', valor: 'R$ 0,00', tipo: 'valor' },
        { titulo: 'Contratos a Vencer', valor: 0, tipo: 'alerta' },
      ],

      graficoLabels: [
        'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
        'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez',
      ],
      graficoValores: [],

      calendarOptions: {
        plugins: [dayGridPlugin, interactionPlugin],
        initialView: 'dayGridMonth',
        headerToolbar: {
          left: 'prev,next today',
          center: '',
          right: 'title',
        },
        locale: 'pt-br',
        events: [],
        eventDisplay: 'block',
        eventDidMount: (info) => {
          info.el.classList.add('animated-bar')
        },
        dayMaxEventRows: 3,
      },
    }
  },

  async mounted() {
    this.carregarCalendario()
    await this.carregarCards()
    await this.carregarGrafico()
  },

  methods: {
    carregarCalendario() {
      setTimeout(() => {
        this.calendarOptions.events = [
          { title: 'Entrega de Produto', start: '2025-11-10', color: 'var(--event-blue)' },
          { title: 'Pagamento Empresa C', start: '2025-11-15', color: 'var(--event-green)' },
          { title: 'Reunião de Alinhamento', start: '2025-11-22', color: 'var(--event-orange)' },
          { title: 'Vencimento do Contrato A', start: '2025-11-28', color: '#f1c40f' },
        ]
        this.isLoading = false
      }, 1200)
    },

    async carregarCards() {
      try {
        const data = await dashboardService.getResumo()

        this.cards[0].valor = data.totalContratos
        this.cards[1].valor = data.propostasEmAnalise
        this.cards[2].valor = data.documentosEmAnalise
        this.cards[3].valor = `R$ ${data.valorTotal.toLocaleString('pt-BR')}`
        this.cards[4].valor = `R$ ${data.valorMedio.toLocaleString('pt-BR')}`
        this.cards[5].valor = data.contratosAVencer
      } catch (e) {
        console.error('Erro ao carregar cards:', e)
      }
    },

    async carregarGrafico() {
      try {
        this.graficoValores = await dashboardService.getContratosPorMes()
      } catch (e) {
        console.error('Erro ao carregar gráfico:', e)
      }
    },
  },
}
</script>



<style>
.gradient-bg {
  background: linear-gradient(
    -150deg,
    #101729 0%,
    #15243b 30%,
    #173548 70%,
    #1a4458 85%,
    #26a199 100%
  );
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

/* Calendário alterado de V-Calendar para fullCalendar */

:root {
  --event-blue: #3498db;
  --event-green: #1abc9c;
  --event-orange: #f39c12;
  --text-primary: #e0e0e0;
  --border-color: #2c3e50;
  --accent-color: #7ac1bd;
  --bg-primary: #15243b;
}

.calendar-wrapper {
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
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

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.custom-calendar {
  background-color: var(--bg-primary);
  height: 600px;
  padding: 1rem;
  border-radius: 16px;
  border: none;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  color: var(--text-primary);
  width: 100%;
}

.fc .fc-toolbar-title {
  color: var(--text-primary);
  font-weight: 600;
}

.fc .fc-button {
  background: transparent;
  border: none;
  color: var(--text-primary);
  border-radius: 50%;
  width: 36px;
  height: 36px;
  transition: all 0.3s ease;
}
.fc .fc-button:hover {
  background-color: var(--border-color);
  color: #fff;
}

.fc-daygrid-day-number {
  color: var(--text-primary);
  text-decoration: none;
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

.calendar-legend {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 1rem;
  color: var(--text-primary);
  font-size: 0.9rem;
  padding-left: 1rem;
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 5px;
}
</style>
