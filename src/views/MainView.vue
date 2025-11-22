<template>
  <div class="gradient-bg text-white min-vh-100">
    <NavBar />

    <div class="container py-5 content-wrapper">
      <h3 class="fw-semibold mb-4">Dashboard</h3>

      <!-- CARDS COMPONENT -->
      <DashboardCards :cards="cards" />

      <div class="row g-4 mt-4">
        <!-- CALENDÁRIO COMPONENT -->
        <div class="col-md-6">
          <div class="metric-card p-4">
            <h6 class="mb-3">Agenda</h6>
            <DashboardCalendar :loading="isLoading" :options="calendarOptions" />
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
import NavBar from "@/components/NavBar.vue";
import DashboardCards from "@/components/dashboard/DashboardCards.vue";
import DashboardCalendar from "@/components/dashboard/DashboardCalendar.vue";
import BarChartComponent from "@/components/dashboard/BarChartComponent.vue";

import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { dashboardService } from "@/services/dashboardService";

export default {
  name: "MainView",
  components: {
    NavBar,
    DashboardCards,
    DashboardCalendar,
    BarChartComponent,
  },

  data() {
    return {
      isLoading: true,

      cards: [
        { titulo: "Contratos Totais", valor: 0 },
        { titulo: "Propostas em Análise", valor: 0 },
        { titulo: "Documentos em Análise", valor: 0 },
        { titulo: "Valor Total", valor: "R$ 0,00", tipo: "valor" },
        { titulo: "Valor Médio", valor: "R$ 0,00", tipo: "valor" },
        { titulo: "Contratos a Vencer", valor: 0, tipo: "alerta" },
      ],

      graficoLabels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
      graficoValores: [],

      calendarOptions: {
        plugins: [dayGridPlugin, interactionPlugin],
        initialView: "dayGridMonth",
        locale: "pt-BR",
        headerToolbar: { left: "prev,next today", center: "", right: "title" },
        events: [],
      },
    };
  },

  async mounted() {
    this.carregarCalendario();
    await this.carregarCards();
    await this.carregarGrafico();
  },

  methods: {
    carregarCalendario() {
      setTimeout(() => {
        this.calendarOptions.events = [
          { title: "Entrega de Produto", start: "2025-11-10", color: "var(--event-blue)" },
          { title: "Pagamento Empresa C", start: "2025-11-15", color: "var(--event-green)" },
          { title: "Reunião de Alinhamento", start: "2025-11-22", color: "var(--event-orange)" },
          { title: "Vencimento do Contrato A", start: "2025-11-28", color: "#f1c40f" },
        ];
        this.isLoading = false;
      }, 1200);
    },

    async carregarCards() {
      const data = await dashboardService.getResumo();

      this.cards[0].valor = data.totalContratos;
      this.cards[1].valor = data.propostasEmAnalise;
      this.cards[2].valor = data.documentosEmAnalise;
      this.cards[3].valor = `R$ ${data.valorTotal.toLocaleString("pt-BR")}`;
      this.cards[4].valor = `R$ ${data.valorMedio.toLocaleString("pt-BR")}`;
      this.cards[5].valor = data.contratosAVencer;
    },

    async carregarGrafico() {
      this.graficoValores = await dashboardService.getContratosPorMes();
    },
  },
};
</script>

<style>
.gradient-bg {
  background: linear-gradient(-150deg, #101729 0%, #15243b 30%, #173548 70%, #1a4458 85%, #26a199 100%);
  min-height: 100vh;
  min-width: 100vw;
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
</style>
