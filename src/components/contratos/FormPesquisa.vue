<template>
  <form class="my-2 my-lg-0">
    <label for="pesquisa" class="sr-only mt-2"><i class="bi bi-search"></i></label>
    <div class="input-group">

      <input
        type="text"
        @input="search"
        placeholder="buscar por código ou cliente"
        class="form-control mr-sm-2 input-pesquisa"
      />
    </div>

  </form>
</template>

<script>
export default {
  name: 'FormPesquisa',
  emits: ['search'],
  methods: {
    search(event) {
      this.$emit('search', event.target.value)
    },
  },
}
</script>

<style scoped>
.input-pesquisa {
  min-width: 400px;
  background-color: #1e293b6f;
  border: solid 0.2px #475569;
  color: white;
  border-radius: 25px;
}
.form-control::placeholder {
  color: rgba(255, 255, 255, 0.688);
}
</style>
