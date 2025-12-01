<template>
  <div class="modal-overlay" @click.self="close">
    <div class="modal-card">
      <h3>{{ isEdit ? 'Editar Atividade' : 'Nova Atividade' }}</h3>

      <label>Título</label>
      <input v-model="form.titulo" class="modal-input" />

      <label>Descrição</label>
      <textarea v-model="form.descricao" class="modal-input" rows="3"></textarea>

      <label>Responsável (ID)</label>
      <input type="number" v-model.number="form.responsavel_id" class="modal-input" />

      <label>Status</label>
      <select v-model="form.status" class="modal-input">
        <option value="a_fazer">A Fazer</option>
        <option value="em_andamento">Em Andamento</option>
        <option value="concluida">Concluída</option>
      </select>

      <div class="actions">
        <button class="btn-cancel" @click="close">Cancelar</button>

        <button class="btn-save" @click="save" :disabled="saving">
          <span v-if="saving" class="spinner-border spinner-border-sm"></span>
          <span v-else>{{ isEdit ? 'Salvar' : 'Criar' }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ModalCriarTarefa',
  props: {
    tarefa: Object,
    statusPadrao: String,
  },
  data() {
    return {
      saving: false,
      form: {
        id: null,
        titulo: '',
        descricao: '',
        responsavel_id: null,
        status: this.statusPadrao,
        tipo: 'atividade',
      },
    }
  },
  computed: {
    isEdit() {
      return !!this.form.id
    },
  },
  watch: {
    tarefa: {
      immediate: true,
      handler(t) {
        if (t) this.form = { ...t }
      },
    },
  },
  methods: {
    close() {
      this.$emit('close')
    },
    async save() {
      if (!this.form.titulo.trim()) return alert('Título obrigatório')

      this.saving = true
      try {
        await this.$emit('save', { ...this.form }, this.form.id)
      } finally {
        this.saving = false
      }
    },
  },
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-card {
  background: #0f1720;
  padding: 18px;
  border: 1px solid #475569;
  border-radius: 10px;
  width: 480px;
  color: white;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.modal-input {
  background: #334155;
  border: 1px solid #475569;
  padding: 8px;
  border-radius: 8px;
  color: white;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.btn-cancel {
  background: #64748b;
  border: none;
  padding: 8px 12px;
  border-radius: 8px;
  color: white;
}

.btn-save {
  background: #14bfa4;
  border: none;
  padding: 8px 12px;
  border-radius: 8px;
  color: #11343e;
}
</style>
