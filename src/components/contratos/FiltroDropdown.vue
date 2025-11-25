<template>
  <div class="filtro-select">
    <select @change="filter" class="select-filtro">
      <option value="todos" selected>Status</option>
      <option value="rascunho">Rascunho</option>
      <option value="ativo">Ativo</option>
      <option value="suspenso">Suspenso</option>
      <option value="encerrado">Encerrado</option>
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
.filtro-select {
  display: inline-block;
}
.select-filtro {
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid #475569;
  background-color: #1e293b6f;
  color: white;
  font-size: 0.95rem;
  min-width: 150px;
}

.select-filtro:focus {
  outline: none;
  border-color: #888;
}
</style>
