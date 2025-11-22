<!-- src/views/ReuniaoView.vue -->
<template>
  <div class="container gradient-bg">
    <NavBar />
    
    <h2 class="text-white col-12">Reuniões</h2>

    <!-- filtros no topo (mesmo padrão da página de contratos) -->
    <div class="filtros">
      <!-- usar FormPesquisa se existir, senão fallback input -->
      <FormPesquisa v-if="hasFormPesquisa" @search="onSearch" />
      <div v-else class="buscar-wrapper">
        <i class="bi bi-search"></i>
        <input v-model="busca" placeholder="buscar por data ou pauta" class="input-pesquisa" />
      </div>

      <FiltroDropdown v-if="hasFiltroDropdown" @filter="onFilter" />
      <select v-else class="select-filtro" v-model="filtroStatus">
        <option value="todos">Status</option>
        <option value="agendada">Agendada</option>
        <option value="concluída">Concluída</option>
      </select>
    </div>

    <!-- container principal (grid de 2 colunas) -->
    <ReuniaoComponent
      :reunioes="reunioesFiltradas"
      @editar="onEditar"
      @excluir="onExcluir"
    />

    <!-- botão flutuante -->
    <button class="btn-add" @click="abrirModal()"> <i class="bi bi-plus"></i> </button>

    <!-- modal -->
    <ModalReuniao
      v-if="modalAberto"
      :reuniao="reuniaoSelecionada"
      @fechar="fecharModal"
      @salvar="handleSalvar"
    />
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import ReuniaoComponent from '@/components/reunioes/ReuniaoComponent.vue'
import ModalReuniao from '@/components/reunioes/ModalReuniao.vue'
import { useReuniaoStore } from '@/stores/reuniaoStore'

// tentar usar os componentes de filtros do módulo Contratos se existirem
let FormPesquisa = null
let FiltroDropdown = null
try {
  FormPesquisa = require('@/components/contratos/FormPesquisa.vue').default
  FiltroDropdown = require('@/components/contratos/FiltroDropdown.vue').default
} catch (e) {
  // não existe; ficar sem erro
  FormPesquisa = null
  FiltroDropdown = null
}

export default {
  name: 'ReuniaoView',
  components: { NavBar, ReuniaoComponent, ModalReuniao, FormPesquisa, FiltroDropdown },

  data() {
    return {
      busca: '',
      filtroStatus: 'todos',
      modalAberto: false,
      reuniaoSelecionada: null
    }
  },

  computed: {
    store() { return useReuniaoStore() },

    reunioesFiltradas() {
      const filtro = (this.filtroStatus || '').toLowerCase()
      const termo = (this.busca || '').toLowerCase().trim()

      let lista = (this.store.reunioes || []).slice()

      if (filtro && filtro !== 'todos') {
        lista = lista.filter(r => String(r.status || '').toLowerCase() === filtro)
      }

      if (termo) {
        lista = lista.filter(r => {
          const texto = `${r.pauta} ${r.tipo} ${this.formatData(r.data_iso)}`.toLowerCase()
          return texto.includes(termo)
        })
      }

      // ordenar por data asc
      lista.sort((a, b) => {
        const da = new Date(a.data_iso).getTime() || 0
        const db = new Date(b.data_iso).getTime() || 0
        return da - db
      })

      return lista
    },

    hasFormPesquisa() {
      return !!FormPesquisa
    },
    hasFiltroDropdown() {
      return !!FiltroDropdown
    }
  },

  async created() {
    await this.store.fetchReunioes()
  },

  methods: {
    formatData(iso) {
      if (!iso) return ''
      const d = new Date(iso)
      if (isNaN(d.getTime())) return ''
      const dd = String(d.getDate()).padStart(2,'0')
      const mm = String(d.getMonth()+1).padStart(2,'0')
      const yyyy = d.getFullYear()
      return `${dd}/${mm}/${yyyy}`
    },

    onSearch(value) {
      this.busca = value
    },
    onFilter(value) {
      this.filtroStatus = value || 'todos'
    },

    abrirModal() {
      this.reuniaoSelecionada = null
      this.modalAberto = true
    },
    fecharModal() {
      this.modalAberto = false
      this.reuniaoSelecionada = null
    },
    onEditar(item) {
      this.reuniaoSelecionada = item
      this.modalAberto = true
    },

    async handleSalvar(payload) {
      // payload já contém data_iso e demais campos (construído no modal)
      if (payload.id) {
        await this.store.atualizarReuniao(payload.id, payload)
      } else {
        await this.store.adicionarReuniao(payload)
      }
      this.fecharModal()
    },

    async onExcluir(id) {
      if (!confirm('Deseja realmente excluir esta reunião?')) return
      await this.store.removerReuniao(id)
    }
  }
}
</script>

<style scoped>
.container {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  gap: 20px;
  min-width: 100vw;
  overflow-x: hidden;
}

/* filtros no topo - estilo equivalente à tela de contratos */
.filtros {
  display: flex;
  justify-content: center;
  gap: 12px;
  align-items: center;
  margin-bottom: 12px;
  width: 85vw;
}

.buscar-wrapper {
  display: flex;
  align-items: center;
  border: solid 0.2px #475569;
  border-radius: 25px;
  background-color: #1e293b6f;
  padding-left: 10px;
  flex: 1;
}

.buscar-wrapper i {
  color: #ffffff8c;
  margin: 0 8px;
}

.input-pesquisa {
  min-width: 250px;
  width: 100%;
  background-color: transparent;
  border: none;
  border-radius: 25px;
  color: white;
  padding: 10px;
}

.select-filtro {
  padding: 8px 12px;
  border-radius: 8px;
  border: solid 0.2px #475569;
  background-color: #1e293b6f;
  color: white;
}

/* botao flutuante (igual ao contrato) */
.btn-add {
  position: fixed;
  right: 24px;
  bottom: 20px;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #14bfa4;
  color: #11343e;
  border: none;
  font-size: 1.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 14px rgba(29, 233, 182, 0.22);
}

/* responsividade */
@media (max-width: 600px) {
  .filtros {
    flex-direction: column;
    width: 94vw;
  }
}
</style>
