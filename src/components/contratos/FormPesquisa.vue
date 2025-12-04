<template>
<<<<<<< HEAD
  <form class="my-2 my-lg-0">
    <label for="pesquisa" class="sr-only mt-2"></label>
=======
  <form class="">
>>>>>>> 2b55c685b0ad485d593bc559ecfa8218476f5f21
    <div class="input-group">
      <i class="bi bi-search"></i>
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
</style>
