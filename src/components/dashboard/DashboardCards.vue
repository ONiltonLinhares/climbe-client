<template>
  <div class="row g-4 mb-4">
    <div v-for="(item, index) in cards" :key="index" class="col-6 col-md-4 col-lg-2">
      <div class="metric-card p-3 text-center h-100">
        <h6 class="text-light mb-2">{{ item.titulo }}</h6>
        <h3
          class="fw-bold"
          :class="{
            'text-info': item.tipo === 'valor',
            'text-warning': item.tipo === 'alerta'
          }"
        >
          {{ item.valor }}
        </h3>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "DashboardCards",
  props: {
    cards: { type: Array, required: true }
  }
}
</script>

<style scoped>
.metric-card {
  background-color: #1c2b3b;
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
}
</style>
