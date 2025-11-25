<template>
  <div class="overlay" @click.self="emitirFechar">
    <div class="card-modal" role="dialog" aria-modal="true">
      <h3 class="modal-title">{{ isEdit ? 'Editar Reunião' : 'Agendar Nova Reunião' }}</h3>

      <div class="row">
        <div class="col">
          <label>Data</label>
          <input type="date" v-model="form.data" class="input" :class="{ erro: erro.data }" />
          <small class="msg-erro" v-if="erro.data">{{ erroMsg.data }}</small>
        </div>
        <div class="col">
          <label>Hora de início</label>
          <input type="time" v-model="form.hora" class="input" />
        </div>
      </div>

      <label>Pauta</label>
      <input type="text" v-model="form.pauta" class="input" :class="{ erro: erro.pauta }" />
      <small class="msg-erro" v-if="erro.pauta">{{ erroMsg.pauta }}</small>

      <div class="row">
        <div class="col">
          <label>Tipo</label>
          <select v-model="form.tipo" class="input">
            <option value="online">Online</option>
            <option value="presencial">Presencial</option>
          </select>
        </div>
        <div class="col">
          <label>Status</label>
          <select v-model="form.status" class="input">
            <option value="agendada">Agendada</option>
            <option value="concluida">Concluída</option>
            <option value="cancelada" v-if="isEdit">Cancelada</option>
          </select>
          <small class="msg-erro" v-if="erro.status">{{ erroMsg.status }}</small>
        </div>
      </div>

      <label>Cliente</label>
      <input type="text" v-model="form.cliente" class="input" />

      <label>Descrição</label>
      <textarea v-model="form.desc" class="input" rows="3"></textarea>

      <div class="actions">
        <button type="button" class="btn-cancelar" @click="emitirFechar">Cancelar</button>
        <button type="button" class="btn-salvar" @click="onSalvar">
          {{ isEdit ? 'Salvar' : 'Agendar Reunião' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ModalReuniao',
  props: {
    reuniao: { type: Object, default: null },
  },
  emits: ['fechar', 'salvar'],
  data() {
    return {
      form: {
        id: null,
        data: '',
        hora: '',
        pauta: '',
        tipo: 'online',
        status: 'agendada',
        desc: '',
        cliente: '',
      },
      erro: {
        data: false,
        pauta: false,
        status: false,
      },
      erroMsg: {
        data: '',
        pauta: '',
        status: '',
      },
    }
  },
  computed: {
    isEdit() {
      return !!(this.reuniao && (this.reuniao.id || this.reuniao.id_reuniao))
    },
  },
  created() {
    if (this.reuniao) {
      this.form.id = this.reuniao.id ?? this.reuniao.id_reuniao ?? null
      if (this.reuniao.data_iso) {
        const d = new Date(this.reuniao.data_iso)
        if (!isNaN(d.getTime())) {
          const yyyy = d.getFullYear()
          const mm = String(d.getMonth() + 1).padStart(2, '0')
          const dd = String(d.getDate()).padStart(2, '0')
          this.form.data = `${yyyy}-${mm}-${dd}`
          const hh = String(d.getHours()).padStart(2, '0')
          const min = String(d.getMinutes()).padStart(2, '0')
          this.form.hora = `${hh}:${min}`
        }
      } else if (this.reuniao.data) {
        try {
          const d = new Date(this.reuniao.data)
          if (!isNaN(d.getTime())) {
            const yyyy = d.getFullYear()
            const mm = String(d.getMonth() + 1).padStart(2, '0')
            const dd = String(d.getDate()).padStart(2, '0')
            this.form.data = `${yyyy}-${mm}-${dd}`
          }
        } catch {}
      }
      this.form.pauta = this.reuniao.pauta ?? this.reuniao.titulo ?? ''
      this.form.tipo = this.reuniao.tipo ?? 'online'
      this.form.status = this.reuniao.status ?? 'agendada'
      this.form.desc = this.reuniao.descricao ?? this.reuniao.desc ?? ''
      this.form.cliente = this.reuniao.cliente ?? ''
    }
  },
  methods: {
    emitirFechar() {
      this.$emit('fechar')
    },

    validar() {
      // reset
      this.erro.data = this.erro.pauta = this.erro.status = false
      this.erroMsg.data = this.erroMsg.pauta = this.erroMsg.status = ''

      // pauta obrigatória
      if (!this.form.pauta || !String(this.form.pauta).trim()) {
        this.erro.pauta = true
        this.erroMsg.pauta = 'Pauta obrigatória'
      }

      // data obrigatória e não anterior ao dia atual
      if (!this.form.data) {
        this.erro.data = true
        this.erroMsg.data = 'Selecione a data'
      } else {
        // comparar apenas datas (sem horário)
        const selected = new Date(this.form.data)
        selected.setHours(0, 0, 0, 0)
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        if (selected < today) {
          this.erro.data = true
          this.erroMsg.data = 'Data não pode ser anterior ao dia atual'
        }
      }

      // não permitir criar com status "cancelada"
      if (!this.isEdit && String(this.form.status || '').toLowerCase() === 'cancelada') {
        this.erro.status = true
        this.erroMsg.status = 'Não é possível criar reunião com status cancelada'
      }

      return !(this.erro.data || this.erro.pauta || this.erro.status)
    },

    onSalvar() {
      if (!this.validar()) return
      const dataIso = this.form.hora
        ? new Date(`${this.form.data}T${this.form.hora}`).toISOString()
        : new Date(`${this.form.data}T00:00:00`).toISOString()

      const payload = {
        id: this.form.id ?? undefined,
        data_iso: dataIso,
        pauta: this.form.pauta,
        tipo: this.form.tipo,
        status: this.form.status,
        descricao: this.form.desc,
        cliente: this.form.cliente,
      }

      this.$emit('salvar', payload)
    },
  },
}
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: #00000080;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 60;
}
.card-modal {
  background: #1e293b;
  padding: 20px;
  width: 480px;
  max-width: 95vw;
  border-radius: 8px;
  color: white;
  display: flex;
  flex-direction: column;
  gap: 8px;
  border: 1px solid #334155;
  box-shadow: 0 6px 18px rgba(2, 6, 23, 0.45);
}
.modal-title {
  margin-bottom: 6px;
  font-size: 1.05rem;
}
.row {
  display: flex;
  gap: 10px;
}
.col {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.input {
  background: #0f1724;
  border: 1px solid #263246;
  padding: 8px;
  border-radius: 6px;
  color: white;
}
.input.erro {
  border-color: #ff6b6b;
}
.msg-erro {
  color: #ff6b6b;
  font-size: 0.85rem;
  margin-top: -4px;
}
.actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 6px;
}
.btn-cancelar {
  background: transparent;
  border: 1px solid #334155;
  padding: 8px 12px;
  border-radius: 6px;
  color: #cbd5e1;
}
.btn-salvar {
  background: #14bfa4;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  color: #11343e;
  box-shadow: 0 6px 14px rgba(20, 191, 164, 0.16);
}
@media (max-width: 520px) {
  .row {
    flex-direction: column;
  }
}
</style>
