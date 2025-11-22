<template>
  <form class="form-pesquisa" @submit.prevent>
    <div class="input-group">
      <i class="bi bi-search"></i>
      <input
        type="text"
        :placeholder="placeholder"
        @input="onInput"
        class="input-pesquisa"
      />
    </div>
  </form>
</template>

<script>
export default {
  name: 'ReuniaoFormPesquisa',
  props: {
    placeholder: { type: String, default: 'buscar por data ou pauta' }
  },
  emits: ['search'],
  methods: {
    onInput(e) {
      this.$emit('search', e.target.value);
    }
  }
};
</script>

<style scoped>
.input-group {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  border-radius: 25px;
  background-color: #1e293b6f;
  border: 1px solid #475569;
  color: white;
  min-width: 420px;
  width: 42vw;
  max-width: 640px;
}
.input-group i {
  color: #ffffff8c;
  margin-left: 4px;
}
.input-pesquisa {
  background: transparent;
  border: none;
  outline: none;
  color: white;
  width: 100%;
}
@media (max-width: 900px) {
  .input-group { width: 100%; min-width: 0; }
}
</style>
