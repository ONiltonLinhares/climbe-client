<template>
  <div class="modal-overlay" @click.self="close">
    <div class="modal-card">
      <h3 class="mb-2">{{ isEdit ? 'Editar Atividade' : 'Nova Atividade' }}</h3>

      <label>Título</label>
      <input v-model="form.titulo" class="modal-input form-control" />

      <label>Descrição</label>
      <textarea v-model="form.descricao" class="modal-input form-control" rows="3"></textarea>

      <label>Responsável (ID)</label>
      <input type="number" v-model.number="form.responsavel_id" class="modal-input form-control" />

      <label>Status</label>
      <select v-model="form.status" class="form-select modal-input">
        <option value="a_fazer">A Fazer</option>
        <option value="em_andamento">Em Andamento</option>
        <option value="concluida">Concluída</option>
      </select>

      <div class="actions">
        <button class="btn-cancel btn" @click="close">Cancelar</button>
        <button class="btn-save btn" @click="save" :disabled="saving">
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
    tarefa: { type: Object, default: null },
    statusPadrao: { type: String, default: 'a_fazer' }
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
        tipo: 'atividade'
      }
    }
  },
  computed: {
    isEdit() { return !!this.form.id }
  },
  watch: {
    tarefa: {
      immediate: true,
      handler(t) {
        if (t) {
          this.form = { ...t, tipo: 'atividade' }
        } else {
          this.form = { id: null, titulo: '', descricao: '', responsavel_id: null, status: this.statusPadrao, tipo: 'atividade' }
        }
      }
    }
  },
  methods: {
    close() { this.$emit('close') },
    async save() {
      if (!this.form.titulo || !this.form.titulo.trim()) {
        alert('Título obrigatório')
        return
      }
      this.saving = true
      try {
        this.$emit('save', { ...this.form }, this.form.id || null)
      } catch (err) {
        console.error('Modal save', err)
        alert('Erro ao salvar')
      } finally {
        this.saving = false
      }
    }
  }
}
</script>

<style scoped>
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.45); display:flex; align-items:center; justify-content:center; z-index:999; }
.modal-card { background: #0f1720; color: #fff; padding: 18px; border-radius: 10px; width: 520px; border: 1px solid #475569; display:flex; flex-direction:column; gap:10px; }
.modal-input { background: #334155; border:1px solid #475569; padding:8px; border-radius:8px; color: #fff; width:100%; }
.actions { display:flex; justify-content:flex-end; gap:10px; margin-top:8px; }
.btn-cancel { background:#64748b; color:#fff; border:none; padding:8px 12px; border-radius:8px; }
.btn-save { background:#14bfa4; color:#11343e; border:none; padding:8px 12px; border-radius:8px; }
.spinner-border { border-width: 2px; height: 14px; width: 14px; display:inline-block; vertical-align:middle; }
</style>
