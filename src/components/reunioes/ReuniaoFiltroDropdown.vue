<template>
  <div class="filtro-select">
    <select @change="onChange" class="select-filtro">
      <option value="todos">Status</option>
      <option value="agendada">Agendada</option>
      <option value="pendente">Pendente</option>
      <option value="concluída">Concluída</option>
      <option value="cancelada">Cancelada</option>
    </select>
  </div>
</template>

<script>
export default {
  name: 'ReuniaoFiltroDropdown',
  emits: ['filter'],
  methods: {
    onChange(e) {
      this.$emit('filter', e.target.value);
    }
  }
};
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
</style>
