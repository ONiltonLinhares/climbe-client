<template>
  <div class="propostas-filters d-flex align-items-center gap-3">
    <span class="fw-bold tab-propostas">Propostas</span>
    <div class="input-search-group">
      <span class="search-icon">
        <i class="bi bi-search"></i>
      </span>
      <input
        type="text"
        class="search-input"
        placeholder="buscar por Código ou Título"
        v-model="search"
      />
    </div>
    <div>
      <select v-model="selectedStatus" class="status-select">
        <option value="">status</option>
        <option value="aprovada">Aprovada</option>
        <option value="enviada">Enviada</option>
        <option value="recusada">Recusada</option>
        <option value="rascunho">Rascunho</option>
      </select>
    </div>
  </div>

  <div class="table-area position-relative">
    <div v-if="loading" class="text-center py-5 text-white">
      <span>Carregando propostas...</span>
    </div>

    <table v-else class="propostas-table w-100">
      <thead>
        <tr>
          <th>Código</th>
          <th>Cliente / Título</th>
          <th>Criação</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="proposta in filteredPropostas" :key="proposta.id_proposta">
          <td class="codigo-mono">P-{{ proposta.id_proposta }}</td>

          <td>{{ proposta.titulo }}</td>

          <td>{{ formatDate(proposta.createdAt) }}</td>

          <td>
            <span :class="['status-badge', statusClass(proposta.status)]">
              {{
                proposta.status
                  ? proposta.status.charAt(0).toUpperCase() + proposta.status.slice(1)
                  : '-'
              }}
            </span>
          </td>
        </tr>

        <tr v-if="filteredPropostas.length === 0">
          <td colspan="4" class="text-center py-4" style="color: #a6b6c6">
            Nenhuma proposta encontrada.
          </td>
        </tr>
      </tbody>
    </table>

    <button class="btn-add-proposta" title="Nova Proposta">
      <i class="bi bi-plus"></i>
    </button>
  </div>
</template>

<script>
import { mapState, mapActions } from 'pinia'
import { usePropostasStore } from '@/stores/propostaStore'

export default {
  name: 'PropostasComponent',
  data() {
    return {
      search: '',
      selectedStatus: '',
    }
  },
  computed: {
    ...mapState(usePropostasStore, ['propostas', 'loading']),

    filteredPropostas() {
      let lista = this.propostas || []

      if (this.search) {
        const query = this.search.trim().toLowerCase()
        lista = lista.filter(
          (p) =>
            // Converte ID para string para poder buscar "1", "2"...
            (p.id_proposta && String(p.id_proposta).includes(query)) ||
            (p.titulo && p.titulo.toLowerCase().includes(query)),
        )
      }

      if (this.selectedStatus) {
        lista = lista.filter(
          (p) => p.status && p.status.toLowerCase() === this.selectedStatus.toLowerCase(),
        )
      }
      return lista
    },
  },
  methods: {
    ...mapActions(usePropostasStore, ['fetchPropostas']),

    statusClass(status) {
      if (!status) return ''
      switch (status.toLowerCase()) {
        case 'aprovada':
          return 'status-aprovada'
        case 'enviada':
          return 'status-enviada'
        case 'recusada':
          return 'status-recusada'
        case 'rascunho':
          return 'status-rascunho'
        default:
          return ''
      }
    },

    formatDate(dateString) {
      if (!dateString) return '-'
      try {
        const date = new Date(dateString)
        return date.toLocaleDateString('pt-BR')
      } catch (e) {
        console.log(e)
        return dateString
      }
    },
  },

  mounted() {
    this.fetchPropostas()
  },
}
</script>

<style scoped>
.propostas-filters {
  margin: 48px auto 12px auto;
  max-width: 700px;
  justify-content: flex-start;
}

.tab-propostas {
  font-size: 1.18rem;
  color: #fff;
  padding: 10px 22px;
  border-radius: 20px 20px 0 0;
  background: #232841;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.input-search-group {
  background: #232841;
  border-radius: 18px;
  display: flex;
  align-items: center;
  min-width: 270px;
  height: 40px;
  padding: 0 0.8rem;
  border: none;
  margin-left: 4px;
}

.search-icon {
  color: #a6b6c6;
  margin-right: 7px;
  font-size: 1.15rem;
}

.search-input {
  background: transparent;
  border: none;
  color: #d4e3f6;
  font-size: 1.03rem;
  outline: none;
  flex: 1;
}

.search-input::placeholder {
  color: #a6b6c6;
  opacity: 1;
}

.status-select {
  background: #232841;
  border: none;
  color: #d4e3f6;
  border-radius: 12px;
  height: 40px;
  min-width: 110px;
  padding-left: 1rem;
  font-size: 1.03rem;
  outline: none;
}

.status-select option {
  color: #1a4458;
}

.table-area {
  background: rgba(30, 36, 61, 0.85);
  border-radius: 22px;
  padding: 30px 30px 16px 30px;
  min-height: 410px;
  position: relative;
  box-shadow: 0 4px 24px 0 rgba(16, 23, 41, 0.16);
  border: 1px solid rgba(120, 160, 200, 0.07);
  margin: 0 auto 0 auto;
  max-width: 700px;
}

.propostas-table {
  border-collapse: separate;
  border-spacing: 0 12px;
  color: #d4e3f6;
  margin-bottom: 0;
  background: none;
}

.propostas-table thead tr th {
  color: #a6b6c6;
  font-weight: 600;
  background: none;
  border-bottom: none;
  padding-bottom: 15px;
  font-size: 1.02rem;
}

.propostas-table tbody tr {
  background: none;
}

.propostas-table tbody td {
  color: #d4e3f6;
  font-size: 1.07rem;
  font-family: 'Inter', sans-serif;
  background: none;
  border-top: none;
  border-bottom: none;
  padding-top: 10px;
  padding-bottom: 10px;
}

.codigo-mono {
  font-family: 'Fira Mono', 'JetBrains Mono', 'Consolas', monospace;
  letter-spacing: 0.04em;
}

.status-badge {
  display: inline-block;
  min-width: 88px;
  text-align: center;
  font-size: 1.01rem;
  font-weight: 500;
  border-radius: 13px;
  padding: 4px 0;
  letter-spacing: 0.03em;
  box-shadow: 0 2px 8px #0001;
}

.status-aprovada {
  background: #38b000;
  color: #000;
}

.status-enviada {
  background: #ffd600;
  color: #000;
}

.status-recusada {
  background: #f14653;
  color: #000;
}

.status-rascunho {
  background: #6c757d;
  color: #fff;
}

.btn-add-proposta {
  position: absolute;
  right: 24px;
  bottom: 20px;
  width: 49px;
  height: 49px;
  border-radius: 50%;
  background: #1de9b6;
  color: #11343e;
  border: none;
  font-size: 1.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 14px 0 rgba(29, 233, 182, 0.22);
  transition: background 0.18s;
  z-index: 2;
}

.btn-add-proposta:hover {
  background: #14bfa4;
}

@media (max-width: 900px) {
  .propostas-filters,
  .table-area {
    max-width: 99vw;
  }

  .propostas-table thead tr th,
  .propostas-table tbody td {
    font-size: 0.97rem;
  }

  .input-search-group {
    min-width: 140px;
  }
}
</style>
