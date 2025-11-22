<!-- src/components/reunioes/ModalReuniao.vue -->
<template>
  <div class="overlay" @click.self="emitirFechar">
    <div class="card-modal" role="dialog" aria-modal="true">
      <h3>{{ isEdit ? 'Editar Reunião' : 'Nova Reunião' }}</h3>

      <label>Data:</label>
      <input type="date" v-model="form.data" class="input" :class="{ erro: erro.data }" />
      <small class="msg-erro" v-if="erro.data">Selecione a data</small>

      <label>Hora de início:</label>
      <input type="time" v-model="form.hora" class="input" />

      <label>Pauta:</label>
      <input type="text" v-model="form.pauta" class="input" :class="{ erro: erro.pauta }" />
      <small class="msg-erro" v-if="erro.pauta">Pauta obrigatória</small>

      <label>Tipo:</label>
      <select v-model="form.tipo" class="input">
        <option value="online">Online</option>
        <option value="presencial">Presencial</option>
      </select>

      <label>Status:</label>
      <select v-model="form.status" class="input">
        <option value="agendada">Agendada</option>
        <option value="concluída">Concluída</option>
      </select>

      <label>Descrição:</label>
      <textarea v-model="form.desc" class="input" rows="3"></textarea>

      <div class="actions">
        <button class="btn-cancelar" @click="emitirFechar">Cancelar</button>

        <button class="btn-salvar" @click="onSalvar">
          {{ isEdit ? 'Salvar' : 'Agendar' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ModalReuniao",
  props: {
    reuniao: { type: Object, default: null }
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
        desc: ''
      },
      erro: {
        data: false,
        pauta: false
      }
    }
  },
  computed: {
    isEdit() {
      return !!(this.reuniao && (this.reuniao.id || this.reuniao.id_reuniao))
    }
  },
  created() {
    if (this.reuniao) {
      // preenche form com dados passados
      this.form.id = this.reuniao.id ?? this.reuniao.id_reuniao ?? null
      if (this.reuniao.data_iso) {
        // preencher data (YYYY-MM-DD) e hora separado se possível
        const d = new Date(this.reuniao.data_iso)
        if (!isNaN(d.getTime())) {
          const yyyy = d.getFullYear()
          const mm = String(d.getMonth() + 1).padStart(2, '0')
          const dd = String(d.getDate()).padStart(2, '0')
          this.form.data = `${yyyy}-${mm}-${dd}`

          const hh = String(d.getHours()).padStart(2,'0')
          const min = String(d.getMinutes()).padStart(2,'0')
          this.form.hora = `${hh}:${min}`
        }
      } else if (this.reuniao.data) {
        // se vier somente data no formato ISO simplificado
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
    }
  },
  methods: {
    emitirFechar() {
      this.$emit('fechar')
    },
    validar() {
      this.erro.data = !this.form.data
      this.erro.pauta = !this.form.pauta
      return !(this.erro.data || this.erro.pauta)
    },
    onSalvar() {
      if (!this.validar()) return
      // construir payload com data_iso (se hora fornecida, junta)
      const dataIso = this.form.hora
        ? new Date(`${this.form.data}T${this.form.hora}`).toISOString()
        : new Date(`${this.form.data}T00:00:00`).toISOString()

      const payload = {
        id: this.form.id ?? undefined,
        data_iso: dataIso,
        pauta: this.form.pauta,
        tipo: this.form.tipo,
        status: this.form.status,
        descricao: this.form.desc
      }

      this.$emit('salvar', payload)
    }
  }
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
  padding: 22px;
  width: 560px;
  max-width: 95vw;
  border-radius: 12px;
  color: white;
  display: flex;
  flex-direction: column;
  gap: 8px;
  border: 1px solid #475569;
}

.input {
  background: #334155;
  border: 1px solid #475569;
  padding: 8px;
  border-radius: 8px;
  color: white;
}

.input.erro { border-color: #ff6b6b; }
.msg-erro { color: #ff6b6b; font-size: 0.85rem; margin-top: -4px; }

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
}

.btn-cancelar {
  background: #64748b;
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  color: white;
  cursor: pointer;
}
.btn-salvar {
  background: #14bfa4;
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  color: #11343e;
  cursor: pointer;
}
</style>
