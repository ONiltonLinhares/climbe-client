<template>
  <div class="container-reuniao">

    <!-- Input de busca -->
    <input
      v-model="busca"
      class="input-busca"
      placeholder="Buscar por data ou pauta..."
    />

    <!-- Cards -->
    <div
      class="card-reuniao"
      v-for="item in reunioesFiltradas"
      :key="item.id_reuniao"
    >
      <div class="card-header" @click="toggle(item.id_reuniao)">
        <div>
          <strong>{{ formatData(item.data_iso || item.data) }}</strong>
          — {{ item.pauta }}
        </div>
        <span>
          <i :class="item.aberto ? 'bi bi-chevron-up' : 'bi bi-chevron-down'"></i>
        </span>
      </div>

      <div v-if="item.aberto" class="card-body">

        <p><strong>Pauta:</strong> {{ item.pauta }}</p>
        <p><strong>Tipo:</strong> {{ item.tipo }}</p>
        <p><strong>Status:</strong> {{ item.status }}</p>
        <p><strong>Descrição:</strong> {{ item.desc || '—' }}</p>

        <div class="acoes-card">
          <button class="btn-relatorio">
            <i class="bi bi-upload"></i> Enviar relatório
          </button>

          <button class="btn-download">
            <i class="bi bi-download"></i> Download
          </button>

          <button class="btn-edit" @click.stop="$emit('editar', item)">
            <i class="bi bi-pencil"></i> Editar
          </button>
        </div>

      </div>
    </div>

    <!-- Botão flutuante -->
    <button class="btn-add" @click="$emit('abrir-modal')">
      <i class="bi bi-plus"></i>
    </button>

  </div>
</template>

<script>
export default {
  name: "ReuniaoComponent",

  props: {
    itens: { type: Array, default: () => [] }
  },

  data() {
    return {
      busca: "",
      mocks: [
        {
          id_reuniao: 1,
          data_iso: "2025-11-18T10:00:00.000Z",
          pauta: "Apresentação dos relatórios financeiros",
          tipo: "online",
          status: "agendada",
          desc: "",
          aberto: false
        },
        {
          id_reuniao: 2,
          data_iso: "2025-11-20T14:00:00.000Z",
          pauta: "Revisão contratual",
          tipo: "presencial",
          status: "concluída",
          desc: "",
          aberto: false
        }
      ]
    };
  },

  computed: {
    reunioesCompletas() {
      return [...this.mocks, ...this.itens];
    },

    reunioesFiltradas() {
      const termo = this.busca.toLowerCase();

      return this.reunioesCompletas.filter(r =>
        r.pauta.toLowerCase().includes(termo) ||
        this.formatData(r.data_iso || r.data).includes(termo)
      );
    }
  },

  methods: {
    toggle(id) {
      this.mocks = this.mocks.map(r =>
        r.id_reuniao === id ? { ...r, aberto: !r.aberto } : r
      );

      this.$emit("toggle-extra", id);
    },

    formatData(iso) {
      const d = new Date(iso);
      return d.toLocaleDateString("pt-BR");
    }
  }
};
</script>

<style scoped>
.container-reuniao {
  width: 85vw;
  margin: 20px auto;
}

.input-busca {
  width: 100%;
  padding: 12px;
  margin-bottom: 20px;
  border-radius: 12px;
  background: #334155;
  border: 1px solid #475569;
  color: white;
}

.card-reuniao {
  background: #1e293b;
  border: 1px solid #475569;
  border-radius: 12px;
  margin-bottom: 16px;
  color: white;
  box-shadow: 0 2px 6px #0004;
}

.card-header {
  padding: 16px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header:hover {
  background: #293547;
}

.card-body {
  padding: 16px;
  border-top: 1px solid #384454;
}

.acoes-card {
  margin-top: 12px;
  display: flex;
  gap: 12px;
}

.btn-relatorio,
.btn-download,
.btn-edit {
  background: #14bfa4;
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  color: #11343e;
  cursor: pointer;
}

.btn-download {
  background: #64748b;
  color: white;
}

.btn-edit {
  background: #0ea5e9;
  color: white;
}

.btn-add {
  position: fixed;
  bottom: 20px;
  right: 25px;
  width: 55px;
  height: 55px;
  background: #14bfa4;
  border-radius: 50%;
  border: none;
  color: #11343e;
  font-size: 1.8rem;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
