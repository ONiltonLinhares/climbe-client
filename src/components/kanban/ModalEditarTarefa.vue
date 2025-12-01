<template>
  <div class="modal-bg" @click.self="$emit('close')">
    <div class="modal-card">

      <h3>Editar Tarefa</h3>

      <div class="form">

        <label>Título</label>
        <input v-model="form.titulo" class="form-control" />

        <label>Descrição</label>
        <textarea v-model="form.descricao" class="form-control"></textarea>

        <label>Status</label>
        <select v-model="form.status" class="form-control">
          <option value="a_fazer">A Fazer</option>
          <option value="em_andamento">Em Andamento</option>
          <option value="concluida">Concluída</option>
        </select>

      </div>

      <div class="actions">
        <button class="btn-cancelar" @click="$emit('close')">Cancelar</button>
        <button class="btn-salvar" @click="saveEdit">Salvar</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ModalEditarTarefa",

  props: {
    tarefa: { type: Object, required: true }
  },

  data() {
    return {
      form: {
        titulo: "",
        descricao: "",
        status: "a_fazer"
      }
    }
  },

  mounted() {
    this.form = {
      titulo: this.tarefa.titulo,
      descricao: this.tarefa.descricao,
      status: this.tarefa.status
    }
  },

  methods: {
    saveEdit() {
      const id = this.tarefa.id_tarefa ?? this.tarefa.id

      this.$emit("save", { ...this.form }, id)
    }
  }
}
</script>

<style scoped>
.modal-bg {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.45);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}
.modal-card {
  background: white;
  padding: 25px;
  border-radius: 12px;
  width: 400px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
.btn-salvar {
  background: #14bfa4;
  border: none;
  padding: 8px 16px;
  color: #11343e;
  border-radius: 6px;
  cursor: pointer;
}
.btn-cancelar {
  background: #ccc;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
}
</style>
