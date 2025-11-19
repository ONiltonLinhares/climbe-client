<template>
  <div class="overlay" @click.self="$emit('close')">
    <div class="card-modal">

      <h3>{{ isEdit ? 'Editar Reunião' : 'Nova Reunião' }}</h3>

      <label>Data:</label>
      <input
        type="date"
        v-model="form.data"
        class="input"
        :class="{ erro: erro.data }"
      />
      <small class="msg-erro" v-if="erro.data">Selecione a data</small>

      <label>Hora de início:</label>
      <input
        type="time"
        v-model="form.hora"
        class="input"
      />

      <label>Pauta:</label>
      <input
        type="text"
        v-model="form.pauta"
        class="input"
        :class="{ erro: erro.pauta }"
      />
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
        <button class="btn-cancelar" @click="$emit('close')">Cancelar</button>

        <button class="btn-salvar" @click="salvar">
          {{ isEdit ? 'Salvar' : 'Criar' }}
        </button>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: "ModalReuniao",

  props: {
    value: { type: Object, default: () => ({}) }
  },

  data() {
    return {
      form: {
        id_reuniao: this.value.id_reuniao ?? null,
        data: this.value.data ?? "",
        hora: this.value.hora ?? "",
        pauta: this.value.pauta ?? "",
        tipo: this.value.tipo ?? "online",
        status: this.value.status ?? "agendada",
        desc: this.value.desc ?? ""
      },
      erro: {
        data: false,
        pauta: false
      }
    };
  },

  computed: {
    isEdit() {
      return Boolean(this.form.id_reuniao);
    }
  },

  methods: {
    validar() {
      this.erro.data = !this.form.data;
      this.erro.pauta = !this.form.pauta;

      return !(this.erro.data || this.erro.pauta);
    },

    salvar() {
      if (!this.validar()) return;

      const payload = {
        ...this.form,
        data_iso: this.form.hora
          ? new Date(`${this.form.data}T${this.form.hora}`).toISOString()
          : new Date(`${this.form.data}T00:00`).toISOString()
      };

      this.$emit("save", payload);
      this.$emit("close");
    }
  }
};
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
  padding: 28px;
  width: 600px;
  max-width: 95vw;
  border-radius: 12px;
  color: white;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border: 1px solid #475569;
}

.input {
  background: #334155;
  border: 1px solid #475569;
  padding: 10px;
  border-radius: 8px;
  color: white;
}

.input.erro {
  border-color: #ff6b6b;
}

.msg-erro {
  color: #ff6b6b;
  font-size: 0.8rem;
  margin-top: -6px;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.btn-cancelar {
  background: #64748b;
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  color: white;
}

.btn-salvar {
  background: #14bfa4;
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  color: #11343e;
}
</style>
