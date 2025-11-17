<!-- src/components/contratos/ModalNovoContrato.vue -->
<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-card">
      <h3>{{ isEdit ? 'Editar Contrato' : 'Novo Contrato' }}</h3>


      <label>Empresa:</label>
      <select v-model.number="form.empresa_id" class="modal-input" :class="{ erro: erro.empresa_id }">
        <option value="" disabled>Selecione uma empresa</option>
        <option v-for="e in empresas" :key="e.id" :value="e.id">{{ e.nome_fantasia }}</option>
      </select>
      <small v-if="erro.empresa_id" class="msg-erro">Selecione a empresa</small>


      <label>Proposta:</label>
      <select v-model.number="form.proposta_id" class="modal-input" :class="{ erro: erro.proposta_id }">
        <option value="" disabled>Selecione uma proposta</option>
        <option v-for="p in propostasFiltradas" :key="p.id" :value="p.id">{{ p.titulo }}</option>
      </select>
      <small v-if="erro.proposta_id" class="msg-erro">Selecione a proposta</small>
      <label>Valor Final:</label>
      <input type="number" v-model.number="form.valor_final" class="modal-input" />
      <label>Data de Assinatura:</label>
      <input type="date" v-model="inputDataAssinatura" class="modal-input" :class="{ erro: erro.data_assinatura }" />
      <small v-if="erro.data_assinatura" class="msg-erro">Selecione a data</small>
      <label>Status:</label>
      <select v-model="form.status" class="modal-input">
        <option value="rascunho">Rascunho</option>
        <option value="ativo">Ativo</option>
        <option value="suspenso">Suspenso</option>
        <option value="encerrado">Encerrado</option>
      </select>
      <label>Observações:</label>
      <textarea v-model="form.observacoes" class="modal-input" rows="3"></textarea>

      <label>Arquivo (PDF/DOCX) — placeholder</label>
      <input type="file" accept=".pdf,.doc,.docx" @change="onFileChange" class="modal-input" />
      <small class="msg-erro" v-if="fileWarning">Upload endpoint não disponível; arquivo guardado apenas localmente (placeholder).</small>

      <div class="modal-actions">
        <button class="btn-cancelar" @click="$emit('close')">Cancelar</button>

        <button
          v-if="!isEdit"
          class="btn-salvar"
          @click="criar"
        >Criar</button>

        <button
          v-else
          class="btn-salvar"
          @click="salvarEdicao"
        >Salvar</button>
      </div>
    </div>
  </div>
</template>

<script>

import { useContratoStore } from '@/stores/contratoStore'

export default {
  name: 'ModalNovoContrato',
  props: {

    value: { type: Object, default: () => ({}) },
    mode: { type: String, default: 'create' }
  },
  data() {
    const store = useContratoStore()
    return {
      store,
      form: {

        proposta_id: this.value.proposta_id ?? null,
        empresa_id: this.value.empresa_id ?? null,
        valor_final: this.value.valor_final ?? null,
        data_assinatura: this.value.data_assinatura ?? null, // ISO
        status: this.value.status ?? 'rascunho',
        observacoes: this.value.observacoes ?? ''
      },
      empresas: [],
      propostasAll: [],
      propostasFiltradas: [],
      file: null,
      fileWarning: false,
      erro: {
        empresa_id: false,
        proposta_id: false,
        data_assinatura: false
      }
    }
  },
  computed: {
    isEdit() {
      return this.mode === 'edit' || Boolean(this.value && (this.value.id_contrato || this.value.id))
    },

    inputDataAssinatura: {
      get() {
        if (!this.form.data_assinatura) return ''
        const d = new Date(this.form.data_assinatura)
        if (isNaN(d.getTime())) return ''
        const yyyy = d.getFullYear()
        const mm = String(d.getMonth() + 1).padStart(2, '0')
        const dd = String(d.getDate()).padStart(2, '0')
        return `${yyyy}-${mm}-${dd}`
      },
      set(value) {
        if (!value) {
          this.form.data_assinatura = null
        } else {

          const iso = new Date(value).toISOString()
          this.form.data_assinatura = iso
        }
      }
    }
  },
  watch: {
    'form.empresa_id'(newVal) {

      this.loadPropostasPorEmpresa(newVal)
    }
  },
  mounted() {
    this.loadEmpresas()

    this.loadPropostas()

    if (this.form.empresa_id) this.loadPropostasPorEmpresa(this.form.empresa_id)
  },
  methods: {
    async loadEmpresas() {

      const r = await this.store.listarEmpresas()
      this.empresas = r || []
    },
    async loadPropostas() {
      const r = await this.store.listarPropostas()
      this.propostasAll = r || []
    },
    async loadPropostasPorEmpresa(empresaId) {
      if (!empresaId) {
        this.propostasFiltradas = []
        return
      }

      const propostas = await this.store.listarPropostasPorEmpresa(empresaId)

      this.propostasFiltradas = propostas && proposalsIsArray(propostas) ? propostas :
        (this.propostasAll.filter(p => Number(p.empresa_id) === Number(empresaId) ))

      function proposalsIsArray(v) { return Array.isArray(v) && v.length >= 0 }
    },
    onFileChange(e) {
      this.file = e.target.files[0] || null
      if (this.file) {

        this.fileWarning = true
        console.log('[ModalNovoContrato] arquivo selecionado (placeholder):', this.file)
      } else {
        this.fileWarning = false
      }
    },

    validar() {
      this.erro.empresa_id = !this.form.empresa_id
      this.erro.proposta_id = !this.form.proposta_id
      this.erro.data_assinatura = !this.form.data_assinatura
      return !(this.erro.empresa_id || this.erro.proposta_id || this.erro.data_assinatura)
    },

    async criar() {
      if (!this.validar()) return

      const payload = {
        proposta_id: Number(this.form.proposta_id),
        empresa_id: Number(this.form.empresa_id),
        valor_final: Number(this.form.valor_final ?? 0),
        data_assinatura: this.form.data_assinatura,
        status: this.form.status,
        observacoes: this.form.observacoes
      }
      console.log('[ModalNovoContrato] criar payload:', payload)

      const saved = await this.store.criarContrato(payload)
      if (saved) {
        this.$emit('save', saved)
        this.$emit('close')
      } else {

        this.$emit('save', payload)
        this.$emit('close')
      }
    },

    async salvarEdicao() {
      if (!this.validar()) return
      const id = this.value.id_contrato ?? this.value.id
      if (!id) {
        console.warn('[ModalNovoContrato] salvarEdicao sem id')
        return
      }
      const payload = {
        valor_final: Number(this.form.valor_final ?? 0),
        data_assinatura: this.form.data_assinatura,
        status: this.form.status,
        observacoes: this.form.observacoes
      }
      console.log(`[ModalNovoContrato] editar payload id=${id}:`, payload)
      const updated = await this.store.atualizarContrato(id, payload)
      if (updated) {
        this.$emit('save', updated)
        this.$emit('close')
      } else {

        this.$emit('save', { id, ...payload })
        this.$emit('close')
      }
    }
  }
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
  z-index: 60;
}
.modal-card {
  background: #1e293b;
  padding: 28px;
  width: 560px;
  max-width: 94vw;
  border-radius: 12px;
  color: white;
  border: 1px solid #475569;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.modal-input {
  background: #334155;
  border: 1px solid #475569;
  padding: 8px;
  border-radius: 8px;
  color: white;
  font-size: 0.95rem;
  width: 100%;
}
.modal-input.erro {
  border-color: #ff6b6b;
}
.msg-erro { color: #ff6b6b; font-size: 0.8rem; margin-top: -6px; margin-bottom: 6px; }
.modal-actions { display: flex; justify-content: flex-end; gap: 12px; margin-top: 8px; }
.btn-cancelar { background: #64748b; border: none; padding: 8px 14px; border-radius: 8px; color: white; }
.btn-salvar { background: #14bfa4; border: none; padding: 8px 14px; border-radius: 8px; color: #11343e; }
@media (max-width: 600px) {
  .modal-card { padding: 18px; width: 92vw; }
}
</style>
