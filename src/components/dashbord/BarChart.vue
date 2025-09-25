<template>
  <div class="chart-card">
    <h5 class="chart-title">{{ title }}</h5>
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
          v-for="month in data"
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
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, default: 'Gráfico' },
  data: {
    type: Array,
    required: true,
    validator: (arr) => arr.every(item => 'name' in item && 'value' in item)
  }
})

const maxValue = computed(() => Math.max(...props.data.map(item => item.value)))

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
</style>
