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

      <div class="row g-4 align-items-stretch">
        <div class="col-lg-6 col-md-12">
          <div class="metric-card p-4 h-100">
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

              <div v-if="showModal" class="modal-overlay">
                <div class="modal-box">
                  <h4 class="mb-3">Criar Evento</h4>

                  <div class="form-group">
                    <label>Data</label>
                    <input type="date" v-model="form.data" class="form-control" />
                  </div>

                  <div class="form-group">
                    <label>Hora</label>
                    <input type="time" v-model="form.hora" class="form-control" />
                  </div>

                  <div class="form-group">
                    <label>Tipo do Evento</label>
                    <select v-model="form.tipo" class="form-control">
                      <option value="">Selecione</option>
                      <option value="Entrega">Entrega</option>
                      <option value="Pagamento">Pagamento</option>
                      <option value="Reunião">Reunião</option>
                      <option value="Vencimento">Vencimento</option>
                    </select>
                  </div>

                  <div class="form-group">
                    <label>Pauta</label>
                    <textarea v-model="form.pauta" rows="3" class="form-control"></textarea>
                  </div>

                  <div class="modal-actions">
                    <button class="btn btn-success" @click="salvarAgendamento">Salvar</button>
                    <button class="btn btn-secondary" @click="showModal = false">Cancelar</button>
                  </div>

                  <div v-if="successMessage" class="success-message">
                    {{ successMessage }}
                  </div>
                </div>
              </div>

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

        <div class="col-lg-6 col-md-12">
          <div class="metric-card p-4 h-100 chart-card">
            <h6 class="mb-3">Contratos por Mês</h6>
            <div class="chart-wrapper">
              <BarChartComponent :labels="graficoLabels" :values="graficoValues" />
            </div>
          </div>
          <!-- MODAL AO CLICAR NO EVENTO -->
          <div v-if="showEventoModal" class="modal-overlay">
            <div class="modal-box">
              <h4 class="mb-3">{{ eventoSelecionado.title }}</h4>

              <p><strong>Data:</strong> {{ formatarData(eventoSelecionado.start) }}</p>

              <p v-if="eventoSelecionado.extendedProps.tipo">
                <strong>Tipo:</strong> {{ eventoSelecionado.extendedProps.tipo }}
              </p>

              <p v-if="eventoSelecionado.extendedProps.pauta">
                <strong>Pauta:</strong> {{ eventoSelecionado.extendedProps.pauta }}
              </p>

              <div class="modal-actions">
                <button class="btn btn-secondary" @click="showEventoModal = false">Fechar</button>
              </div>
            </div>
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
        { titulo: 'Contratos Totais', valor: 12 },
        { titulo: 'Propostas em Análise', valor: 5 },
        { titulo: 'Documentos em Análise', valor: 5 },
        { titulo: 'Valor Total', valor: 'R$ 250.000', tipo: 'valor' },
        { titulo: 'Valor Médio', valor: 'R$ 20.000', tipo: 'valor' },
        { titulo: 'Contratos a Vencer', valor: 4, tipo: 'alerta' },
      ],
      graficoLabels: [
        'Jan',
        'Fev',
        'Mar',
        'Abr',
        'Mai',
        'Jun',
        'Jul',
        'Ago',
        'Set',
        'Out',
        'Nov',
        'Dez',
      ],
      graficoValues: [33, 50, 60, 80, 40, 55, 70, 30, 20, 15, 22, 60],
      showModal: false,
      showEventoModal: false,
      eventoSelecionado: null,
      successMessage: '',
      selectedDate: null,
      form: {
        data: '',
        hora: '',
        tipo: '',
        pauta: '',
      },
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
        dateClick: (info) => this.abrirModal(info),
        eventDisplay: 'block',
        eventDidMount: (info) => {
          info.el.classList.add('animated-bar')
        },

        eventContent: (arg) => {
          const color =
            arg.event.backgroundColor ||
            arg.event.extendedProps.backgroundColor ||
            arg.event.color ||
            arg.event.extendedProps.color

          return {
            html: `<div class="event-dot" style="background-color:${color}"></div>`,
          }
        },

        eventClick: (info) => {
          this.eventoSelecionado = info.event
          this.showEventoModal = true
        },
      },
    }
  },

  mounted() {
    setTimeout(() => {
      this.calendarOptions.events = [
        { id: 1, title: 'Entrega de Produto', start: '2025-11-10', color: 'var(--event-blue)' },
        { id: 2, title: 'Pagamento Empresa C', start: '2025-11-15', color: 'var(--event-green)' },
        {
          id: 3,
          title: 'Reunião de Alinhamento',
          start: '2025-11-22',
          color: 'var(--event-orange)',
        },
        { id: 4, title: 'Vencimento do Contrato A', start: '2025-11-28', color: '#f1c40f' },
      ]
      this.isLoading = false
    }, 1200)
  },
  methods: {
    abrirModal(info) {
      this.selectedDate = info.dateStr
      this.form.data = info.dateStr
      this.showModal = true
    },

    exibirEvento(event) {
      alert(`Evento: ${event.title}\nData: ${event.startStr}`)
    },

    salvarAgendamento() {
      if (!this.form.data || !this.form.tipo) {
        this.successMessage = 'Preencha a data e o tipo do evento.'
        setTimeout(() => (this.successMessage = ''), 2000)
        return
      }

      const cores = {
        Entrega: 'var(--event-blue)',
        Pagamento: 'var(--event-green)',
        Reunião: 'var(--event-orange)',
        Vencimento: '#f1c40f',
      }

      const novoEvento = {
        title: this.form.tipo,
        start: `${this.form.data}${this.form.hora ? 'T' + this.form.hora : ''}`,
        color: cores[this.form.tipo],
        extendedProps: {
          tipo: this.form.tipo,
          pauta: this.form.pauta || '',
        },
      }

      const calendarApi = this.$refs.calendar.getApi()
      calendarApi.addEvent(novoEvento)

      this.successMessage = 'Evento criado com sucesso!'

      setTimeout(() => {
        this.successMessage = ''
        this.showModal = false
      }, 1500)

      this.form = { data: '', hora: '', tipo: '', pauta: '' }
    },

    formatarData(data) {
      const d = new Date(data)

      const dia = d.getDate().toString().padStart(2, '0')
      const mes = (d.getMonth() + 1).toString().padStart(2, '0')
      const ano = d.getFullYear()

      const horas = d.getHours().toString().padStart(2, '0')
      const minutos = d.getMinutes().toString().padStart(2, '0')

      return `${dia}/${mes}/${ano} às ${horas}:${minutos}`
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

/* Gráfico de barras */
.chart-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: #1c2b3b;
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
  height: 100%;
}

.chart-wrapper {
  flex-grow: 1;
  height: 100%;
  min-height: 100%;
}

@media (max-width: 991px) {
  .chart-wrapper {
    min-height: 400px;
  }
}

/* Calendário alterado de V-Calendar para fullCalendar */

:root {
  --event-blue: #3498db;
  --event-green: #1abc9c;
  --event-orange: #f39c12;
  --text-primary: #e0e0e0;
  --text-secondary: #c0c0c0;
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

.fc-col-header-cell-cushion {
  color: var(--text-primary) !important;
  font-weight: 600;
  text-decoration: none;
}

.fc-col-header {
  background-color: rgb(36, 61, 71) !important;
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

.fc-daygrid-day:hover {
  background-color: rgba(255, 255, 255, 0.06) !important;
}

.fc-daygrid-day:hover .fc-daygrid-day-number {
  font-weight: 600 !important;
}

.fc .fc-button.fc-today-button span {
  display: inline-block;
  background-color: var(--accent-color) !important;
  color: #fff !important;
  padding: 6px 14px !important;
  border-radius: 8px !important;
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

.fc-daygrid-event {
  background: none !important;
  border: none !important;
  padding: 1 !important;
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
  margin-right: -3px;
}

/* ===== Modal  ===== */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.modal-box {
  background: #1e2a38;
  padding: 25px;
  width: 420px;
  border-radius: 16px;
  color: #fff;
  box-shadow: 0 0 25px rgba(0, 0, 0, 0.4);
  animation: fadeIn 0.25s ease;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  font-size: 0.9rem;
  color: #cfd9e1;
  margin-bottom: 5px;
  display: block;
}

.form-control {
  width: 100%;
  padding: 10px;
  background: #15243b;
  border: 1px solid #2c3e50;
  border-radius: 10px;
  color: #fff;
}

.form-control:focus {
  outline: none;
  border-color: var(--accent-color);
}

/* Buttons */
.modal-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
}

.btn {
  border: none;
  padding: 10px 18px;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.2s;
}

.btn-success {
  background: #1abc9c;
  color: #fff;
}
.btn-success:hover {
  background: #159d82;
}

.btn-secondary {
  background: #34495e;
  color: #fff;
}
.btn-secondary:hover {
  background: #2c3e50;
}

/* Mensagem de Sucesso */
.success-message {
  background: #27ae60;
  padding: 10px;
  margin-top: 15px;
  border-radius: 10px;
  text-align: center;
}

/* Fade animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.fc-daygrid-day {
  border: 1px solid var(--text-secondary) !important;
}

.fc .fc-scrollgrid {
  border: 2px solid var(--text-secondary) !important;
  border-radius: 12px;
}

.fc {
  border-radius: 12px !important;
  overflow: hidden !important;
}

.fc .fc-scrollgrid-liquid {
  border-radius: 12px !important;
  overflow: hidden !important;
}

.fc .fc-scrollgrid {
  border-radius: 8px !important;
}

.fc-theme-standard td,
.fc-theme-standard th {
  border-color: rgba(255, 255, 255, 0.25) !important;
}

.fc-daygrid-day-events {
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 4px !important;
  justify-content: left !important;
  padding-top: 0px !important;
  padding-left: 10px;
}

.fc-daygrid-event,
.fc-daygrid-event.fc-event {
  display: inline-flex !important;
  width: auto !important;
  min-width: 0 !important;
  max-width: none !important;
  padding: 0 !important;
  margin: 0 !important;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

.event-dot {
  width: 10px;
  height: 10px;
  border-radius: 60%;
  display: inline-block;
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.06);
  vertical-align: left;
}

.fc-daygrid-event .event-dot + .fc-event-title,
.fc-daygrid-event .fc-event-title {
  display: none !important;
}
</style>
