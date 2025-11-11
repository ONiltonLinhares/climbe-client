<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-card">
      <h3>Novo Contrato</h3>

      <label>Cliente:</label>
      <input
        type="text"
        v-model="form.cliente"
        class="modal-input"
        :class="{ erro: erro.cliente }"
        placeholder="Digite o nome do cliente"
      />
      <small v-if="erro.cliente" class="msg-erro">Campo obrigatório</small>

      <label>Data de Criação:</label>
      <input
        type="date"
        v-model="form.criacao"
        class="modal-input"
        :class="{ erro: erro.criacao }"
      />
      <small v-if="erro.criacao" class="msg-erro">Selecione uma data</small>

      <label>Vencimento:</label>
      <input
        type="date"
        v-model="form.vencimento"
        class="modal-input"
        :class="{ erro: erro.vencimento }"
      />
      <small v-if="erro.vencimento" class="msg-erro">Selecione uma data</small>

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
import { contratosService } from '@/services/contratosService'

export default {
  name: 'ModalNovoContrato',
  props: {
    value: Object,
  },
  data() {
    return {
      form: { ...this.value },
      erro: {
        cliente: false,
        criacao: false,
        vencimento: false,
      },
    }
  },
  methods: {
    formatarData(isoDate) {
      if (!isoDate) return ''
      const [ano, mes, dia] = isoDate.split('-')
      return `${dia}/${mes}/${ano}`
    },

    validar() {
      this.erro.cliente = !this.form.cliente
      this.erro.criacao = !this.form.criacao
      this.erro.vencimento = !this.form.vencimento

      return !(this.erro.cliente || this.erro.criacao || this.erro.vencimento)
    },

    async emitirSalvar() {
      if (!this.validar()) return

      const dadosFormatados = {
        ...this.form,
        criacao: this.formatarData(this.form.criacao),
        vencimento: this.formatarData(this.form.vencimento),
      }

      // tenta salvar na API
      const salvo = await contratosService.salvar(dadosFormatados)

      // se conseguir, retorna o salvo
      if (salvo) {
        this.$emit('save', salvo)
      } else {
        // fallback → retorna local
        this.$emit('save', dadosFormatados)
      }
    },
  },
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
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

.modal-input.erro {
  border-color: #ff6b6b;
}

.msg-erro {
  color: #ff6b6b;
  font-size: 0.8rem;
  margin-top: -10px;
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
</style>
