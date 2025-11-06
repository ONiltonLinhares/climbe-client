<template>
  <div class="filtro-select">
    <select @change="filter" class="select-filtro">
      <option value="todos" selected>Status</option>
      <option value="ativos">Ativos</option>
      <option value="expirados">Expirados</option>
      <option value="analise">Em Análise</option>
    </select>
  </div>
</template>

<script>
export default {
  name: 'FiltroDropdown',
  emits: ['filter'],
  methods: {
    filter(event) {
      this.$emit('filter', event.target.value)
    },
  },
}
</script>

<style scoped>
.select-filtro {
  padding: 6px 10px;
  border-radius: 6px;
  border: solid 0.2px #475569;
  background-color: #1e293b6f;
  font-size: 14px;
  cursor: pointer;
  color: white;
}

.select-filtro:focus {
  outline: none;
  border-color: #888;
}
</style>
