<template>
  <form @submit.prevent>
    <div class="input-group">
      <i class="bi bi-search"></i>
      <input
        type="text"
        :placeholder="placeholder"
        @input="onInput"
        class="input-pesquisa form-control mr-sm-2"
        aria-label="Pesquisar reuniões"
      />
    </div>
  </form>
</template>

<script>
export default {
  name: 'ReuniaoFormPesquisa',
  props: {
    placeholder: { type: String, default: 'buscar por data ou pauta' },
  },
  emits: ['search'],
  methods: {
    onInput(e) {
      this.$emit('search', e.target.value)
    },
  },
}
</script>

<style scoped>
.input-pesquisa {
  min-width: 250px;
  width: 35vw;
  background-color: #1e293b6f;
  border: none;
  border-radius: 25px;
  color: white;
}

.form-control::placeholder {
  color: rgba(255, 255, 255, 0.688);
}

.input-group {
  color: #fff;
  align-items: center;
  justify-content: space-evenly;
  border: solid 0.2px #475569;
  border-radius: 25px;
  background-color: #1e293b6f;
  padding-left: 10px;
}

.input-group i {
  color: #ffffff8c;
}

.form-control:focus {
  box-shadow: none;
}
@media (max-width: 900px) {
  .input-group {
    width: 100%;
    min-width: 0;
  }
}
</style>
