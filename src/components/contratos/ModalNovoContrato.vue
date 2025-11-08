<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-card">
      <h3>Novo Contrato</h3>

      <label>Cliente:</label>
      <input type="text" v-model="form.cliente" class="modal-input" />

      <label>Data de Criação:</label>
      <input type="date" v-model="form.criacao" class="modal-input" />

      <label>Vencimento:</label>
      <input type="date" v-model="form.vencimento" class="modal-input" />

      <label>Status:</label>
      <select v-model="form.status" class="modal-input">
        <option>Ativo</option>
        <option>Em Análise</option>
        <option>Expirado</option>
      </select>

      <div class="modal-actions">
        <button class="btn-cancelar" @click="$emit('close')">Cancelar</button>
        <button class="btn-salvar" @click="emitirSalvar">Salvar</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ModalNovoContrato',
  props: {
    value: Object,
  },
  data() {
    return {
      form: { ...this.value },
    }
  },
  methods: {
    // Converte "yyyy-MM-dd" → "dd/mm/yyyy"
    formatarData(isoDate) {
      if (!isoDate) return ''
      const [ano, mes, dia] = isoDate.split('-')
      return `${dia}/${mes}/${ano}`
    },

    emitirSalvar() {
      const dadosFormatados = {
        ...this.form,
        criacao: this.formatarData(this.form.criacao),
        vencimento: this.formatarData(this.form.vencimento),
      }
      this.$emit('save', dadosFormatados)
    },
  },
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: #00000085;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 50;
}

.modal-card {
  background: #1e293b;
  padding: 40px;
  width: 500px;
  max-width: 90vw;
  border-radius: 16px;
  color: white;
  border: 1px solid #475569;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.modal-input {
  background: #334155;
  border: 1px solid #475569;
  padding: 10px;
  border-radius: 8px;
  color: white;
  font-size: 0.95rem;
}

.modal-card h3 {
  text-align: center;
  margin-bottom: 6px;
  font-size: 1.25rem;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 14px;
  margin-top: 18px;
}

.btn-cancelar,
.btn-salvar {
  padding: 9px 18px;
  border-radius: 8px;
  font-size: 0.95rem;
}

.btn-cancelar {
  background: #64748b;
  border: none;
  color: white;
}

.btn-salvar {
  background: #14bfa4;
  border: none;
  color: #11343e;
}

@media (max-width: 480px) {
  .modal-card {
    padding: 30px;
    width: 90vw;
  }

  .modal-card h3 {
    font-size: 1.1rem;
  }

  .modal-input {
    font-size: 0.9rem;
  }

  .btn-cancelar,
  .btn-salvar {
    font-size: 0.85rem;
    padding: 8px 14px;
  }
}
@media (max-width: 1024px) {
  .modal-card {
    padding: 30px;
    margin-top: auto;
  }
}
</style>
