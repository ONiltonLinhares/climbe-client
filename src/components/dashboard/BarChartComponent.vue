<template>
  <div class="chart-container">
    <Bar :data="chartData" :options="chartOptions" />
  </div>
</template>

<script>
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

export default {
  name: 'BarChartComponent',
  components: { Bar },
  props: {
    labels: {
      type: Array,
      default: () => [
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
    },
    values: {
      type: Array,
      default: () => [33, 50, 60, 80, 40, 55, 70, 30, 20, 15, 22, 65],
    },
  },
  computed: {
    chartData() {
      return {
        labels: this.labels,
        datasets: [
          {
            label: 'Contratos',
            backgroundColor: '#26a199',
            borderRadius: 8,
            data: this.values,
          },
        ],
      }
    },
    chartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: 'Contratos por Mês',
            color: '#ffffff',
            font: { size: 16 },
          },
        },
        scales: {
          x: {
            ticks: { color: '#ccc' },
            grid: { color: 'rgba(255,255,255,0.03)' },
          },
          y: {
            ticks: { color: '#ccc' },
            grid: { color: 'rgba(255,255,255,0.03)' },
          },
        },
      }
    },
  },
}
</script>

<style scoped>
.chart-container {
  height: 80%;
  width: 100%;
  margin-top: 5%;
  height: 310px;
  width: 100%;
}
</style>
