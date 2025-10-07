<template>
  <form class="form-inline my-2 my-lg-0">
    <label for="pesquisa" class="sr-only">Pesquisar</label>
    <div class="input-group">
      <input type="text" @input="search" placeholder="Pesquisar" class="form-control mr-sm-2" />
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

<style scoped></style>
