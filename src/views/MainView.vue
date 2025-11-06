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

            <div class="calendar-wrapper">
              <DatePicker 
                v-model="selectedDate" 
                inline
              >
                <template #date="slotProps">
                  <div 
                    :class="getDateClass(slotProps.date)"
                    class="custom-date-cell"
                  >
                    {{ slotProps.date.day }}
                  </div>
                </template>
              </DatePicker>
            </div>

            <div class="mt-3 small text-light">
              <span class="me-3"><span class="dot reuniao"></span> Reunião</span>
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
import DatePicker from 'primevue/datepicker'

export default {
  name: 'MainView',
  components: {
    NavBar,
    BarChartComponent,
    DatePicker,
  },
  data() {
    return {
      selectedDate: new Date(),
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
          tipo: 'reuniao',
          date: new Date(2025, 10, 18),
          label: 'Reunião',
        },
        {
          tipo: 'entrega',
          date: new Date(2025, 10, 20),
          label: 'Entrega',
        },
        {
          tipo: 'pagamento',
          date: new Date(2025, 10, 25),
          label: 'Pagamento',
        },
        {
          tipo: 'vencimento',
          date: new Date(2025, 10, 15),
          label: 'Vencimento',
        },
      ],
    }
  },
  methods: {
    getDateClass(date) {
      const evento = this.eventos.find(e => 
        e.date.getDate() === date.day &&
        e.date.getMonth() === date.month &&
        e.date.getFullYear() === date.year
      )
      
      if (evento) {
        return `has-event event-${evento.tipo}`
      }
      return ''
    }
  }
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

/* Wrapper do calendário */
.calendar-wrapper {
  background-color: #1c2b3b;
  border-radius: 12px;
  padding: 1rem;
}

/* ---- CALENDÁRIO PRIMEVUE - FORÇAR CORES ---- */
.calendar-wrapper :deep(*) {
  box-sizing: border-box;
}

.calendar-wrapper :deep(.p-datepicker) {
  width: 100%;
  background-color: #1c2b3b !important;
  border: none !important;
  color: #ffffff !important;
  box-shadow: none !important;
  font-family: inherit !important;
}

.calendar-wrapper :deep(.p-datepicker-header) {
  background-color: #1c2b3b !important;
  border: none !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
  padding: 1rem 0.5rem !important;
  margin-bottom: 1rem !important;
}

.calendar-wrapper :deep(.p-datepicker-title) {
  color: #ffffff !important;
  font-weight: 600 !important;
  font-size: 1rem !important;
}

.calendar-wrapper :deep(.p-datepicker-view-month),
.calendar-wrapper :deep(.p-datepicker-year) {
  color: #ffffff !important;
  background: transparent !important;
}

.calendar-wrapper :deep(.p-datepicker-prev-button),
.calendar-wrapper :deep(.p-datepicker-next-button) {
  color: #ffffff !important;
  background: transparent !important;
  border: none !important;
  width: 2rem !important;
  height: 2rem !important;
  border-radius: 50% !important;
}

.calendar-wrapper :deep(.p-datepicker-prev-button:hover),
.calendar-wrapper :deep(.p-datepicker-next-button:hover) {
  background-color: rgba(38, 161, 153, 0.2) !important;
  color: #ffffff !important;
}

.calendar-wrapper :deep(.p-datepicker-calendar-container) {
  background-color: #1c2b3b !important;
}

.calendar-wrapper :deep(.p-datepicker-calendar) {
  width: 100% !important;
  background-color: #1c2b3b !important;
}

.calendar-wrapper :deep(.p-datepicker-weekheader) {
  background-color: #1c2b3b !important;
}

.calendar-wrapper :deep(.p-datepicker-weekheader span) {
  color: #d0d0d0 !important;
  font-weight: 600 !important;
  font-size: 0.85rem !important;
}

.calendar-wrapper :deep(.p-datepicker-calendar thead) {
  background-color: #1c2b3b !important;
}

.calendar-wrapper :deep(.p-datepicker-calendar thead th) {
  color: #d0d0d0 !important;
  font-weight: 600 !important;
  padding: 0.5rem !important;
  background-color: #1c2b3b !important;
  text-align: center !important;
}

.calendar-wrapper :deep(.p-datepicker-calendar tbody) {
  background-color: #1c2b3b !important;
}

.calendar-wrapper :deep(.p-datepicker-calendar td) {
  padding: 0.2rem !important;
  background-color: #1c2b3b !important;
  text-align: center !important;
}

.calendar-wrapper :deep(.p-datepicker-calendar td > *) {
  width: 2.5rem !important;
  height: 2.5rem !important;
  border-radius: 50% !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  color: #ffffff !important;
  background-color: transparent !important;
  transition: all 0.2s !important;
  border: none !important;
  margin: 0 auto !important;
}

.calendar-wrapper :deep(.p-datepicker-calendar td.p-datepicker-today > *) {
  background-color: rgba(38, 161, 153, 0.4) !important;
  color: #ffffff !important;
  font-weight: 700 !important;
}

.calendar-wrapper :deep(.p-datepicker-calendar td:not(.p-disabled):hover > *) {
  background-color: rgba(38, 161, 153, 0.3) !important;
  color: #ffffff !important;
}

.calendar-wrapper :deep(.p-datepicker-calendar td.p-disabled > *) {
  color: rgba(255, 255, 255, 0.25) !important;
  background-color: transparent !important;
}

.calendar-wrapper :deep(.p-datepicker-weeknumber) {
  color: rgba(255, 255, 255, 0.5) !important;
  font-size: 0.75rem !important;
  background-color: #1c2b3b !important;
}

/* Eventos no calendário */
.calendar-wrapper :deep(.custom-date-cell) {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  color: #ffffff !important;
}

.calendar-wrapper :deep(.custom-date-cell.has-event) {
  font-weight: 600;
}

.calendar-wrapper :deep(.custom-date-cell.has-event::after) {
  content: '';
  position: absolute;
  bottom: 3px;
  left: 50%;
  transform: translateX(-50%);
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

.calendar-wrapper :deep(.custom-date-cell.event-reuniao::after) {
  background-color: #26a199;
  box-shadow: 0 0 4px #26a199;
}

.calendar-wrapper :deep(.custom-date-cell.event-vencimento::after) {
  background-color: #e8a317;
  box-shadow: 0 0 4px #e8a317;
}

.calendar-wrapper :deep(.custom-date-cell.event-entrega::after) {
  background-color: #17a2b8;
  box-shadow: 0 0 4px #17a2b8;
}

.calendar-wrapper :deep(.custom-date-cell.event-pagamento::after) {
  background-color: #4caf50;
  box-shadow: 0 0 4px #4caf50;
}

/* ---- LEGENDA ---- */
.dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 5px;
}
.reuniao { background-color: #26a199; }
.vencimento { background-color: #e8a317; }
.entrega { background-color: #17a2b8; }
.pagamento { background-color: #4caf50; }

.metric-card > .bar-wrapper {
  height: 250px;
}
</style>