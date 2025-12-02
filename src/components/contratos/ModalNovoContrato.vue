<template>
  <div class="modal-overlay" @click.self="emitClose">
    <div class="modal-card" role="dialog" aria-modal="true">
      <h3>{{ isEdit ? 'Editar Contrato' : 'Novo Contrato' }}</h3>

      <label>Empresa (nome fantasia):</label>
      <select
        v-model.number="form.empresa_id"
        class="modal-input"
        :class="{ erro: erro.empresa_id }"
      >
        <option :value="null" disabled>Selecione a empresa</option>
        <option v-for="e in empresas" :key="e.id_empresa" :value="e.id_empresa">
          {{ e.nome_fantasia }}
        </option>
      </select>
      <small v-if="erro.empresa_id" class="msg-erro">Selecione a empresa</small>

      <label>Proposta (título):</label>
      <select
        v-model.number="form.proposta_id"
        class="modal-input"
        :class="{ erro: erro.proposta_id }"
      >
        <option :value="null" disabled>Selecione a proposta</option>
        <option v-for="p in propostasFiltradas" :key="p.id_proposta" :value="p.id_proposta">
          {{ p.titulo }}
        </option>
      </select>
      <small v-if="erro.proposta_id" class="msg-erro">Selecione a proposta</small>

      <label>Valor Final:</label>
      <input type="number" step="0.01" v-model.number="form.valor_final" class="modal-input" />

      <label>Data de Assinatura:</label>
      <input
        type="date"
        v-model="inputDataAssinatura"
        class="modal-input"
        :class="{ erro: erro.data_assinatura }"
      />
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

      <label>Arquivo do contrato (PDF / DOCX)</label>
      <input
        type="file"
        name="arquivo"
        ref="fileInput"
        accept=".pdf,.doc,.docx"
        class="modal-input"
        @change="onFileChange"
      />
      <!-- mostra nome do documento atual quando em edição -->
      <small v-if="documentoInfo && documentoInfo.nome" class="msg-info">
        Documento atual: {{ documentoInfo.nome }} (tipo: {{ documentoInfo.tipo }})
      </small>
      <small v-if="fileWarning" class="msg-erro">
        Arquivo selecionado e será enviado ao salvar.
      </small>

      <div class="modal-actions">
        <button class="btn-cancelar" @click="emitClose">Cancelar</button>
        <button v-if="!isEdit" class="btn-salvar" @click="criar">Criar</button>
        <button v-else class="btn-salvar" @click="salvarEdicao">Salvar</button>
      </div>
    </div>
  </div>
</template>

<script>
import { useContratoStore } from '@/stores/contratoStore'
import { contratosService } from '@/services/contratosService'

export default {
  name: 'ModalNovoContrato',
  props: {
    value: { type: Object, default: () => ({}) },
    mode: { type: String, default: 'create' }, // 'create' | 'edit'
  },
  data() {
    const store = useContratoStore()
    return {
      store,
      empresas: [],
      propostasAll: [],
      propostasFiltradas: [],
      file: null,
      fileWarning: false,
      documentoInfo: null, // metadados do documento vinculado (se houver)
      erro: {
        empresa_id: false,
        proposta_id: false,
        data_assinatura: false,
      },
      form: {
        proposta_id: this.value.proposta_id ?? null,
        empresa_id: this.value.empresa_id ?? null,
        valor_final: this.value.valor_final ?? null,
        data_assinatura: this.value.data_assinatura ?? null, // ISO string expected by API
        status: this.value.status ?? 'rascunho',
        observacoes: this.value.observacoes ?? '',
      },
    }
  },
  computed: {
    isEdit() {
      return this.mode === 'edit' || Boolean(this.value && this.value.id_contrato)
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
          // keep full ISO (time 00:00:00Z) — API expects datetime; using local midnight
          const iso = new Date(value).toISOString()
          this.form.data_assinatura = iso
        }
      },
    },
  },
  mounted() {
    this.loadEmpresas()
    this.loadPropostas()
    // preencher form a partir de value (em edição)
    this.hydrateFromValue()
    // sempre exibir todas as propostas
    this.propostasFiltradas = this.propostasAll
  },
  watch: {
    value: {
      handler() {
        this.hydrateFromValue()
      },
      deep: true,
    },
  },
  methods: {
    emitClose() {
      this.$emit('close')
    },

    hydrateFromValue() {
      // preenche o form quando value mudar (edição)
      if (!this.value) return
      this.form.proposta_id = this.value.proposta_id ?? this.value.proposta?.id_proposta ?? null
      this.form.empresa_id = this.value.empresa_id ?? this.value.empresa?.id_empresa ?? null
      this.form.valor_final = this.value.valor_final ?? null
      this.form.data_assinatura =
        this.value.data_assinatura ??
        (this.value.createdAt ? new Date(this.value.createdAt).toISOString() : null)
      this.form.status = this.value.status ?? 'rascunho'
      this.form.observacoes = this.value.observacoes ?? ''
      // propostasFiltradas continua sendo todas as propostas
      this.propostasFiltradas = this.propostasAll

      // se temos documento vinculado, buscar metadados para exibir nome/tipo
      if (this.value && this.value.documento_id) {
        this.loadDocumentoInfo(this.value.documento_id)
      } else {
        this.documentoInfo = null
      }
    },

    async loadEmpresas() {
      const r = await this.store.listarEmpresas()
      this.empresas = r || []
      console.log('[ModalNovoContrato] empresas carregadas:', this.empresas.length)
    },

    async loadPropostas() {
      const r = await this.store.listarPropostas()
      this.propostasAll = r || []
      this.propostasFiltradas = this.propostasAll
      console.log('[ModalNovoContrato] propostas carregadas:', this.propostasAll.length)
    },

    onFileChange(e) {
      this.file = e.target.files[0] || null
      this.fileWarning = !!this.file
      console.log('[ModalNovoContrato] arquivo selecionado:', this.file)
    },

    validar() {
      this.erro.empresa_id = !this.form.empresa_id
      this.erro.proposta_id = !this.form.proposta_id
      this.erro.data_assinatura = !this.form.data_assinatura
      return !(this.erro.empresa_id || this.erro.proposta_id || this.erro.data_assinatura)
    },

    buildPayloadCreate(documento_id = null) {
      const payload = {
        proposta_id: Number(this.form.proposta_id),
        empresa_id: Number(this.form.empresa_id),
        valor_final: Number(this.form.valor_final ?? 0),
        data_assinatura: this.form.data_assinatura ?? null,
        status: this.form.status,
        observacoes: this.form.observacoes ?? '',
      }
      if (documento_id) payload.documento_id = documento_id
      return payload
    },

    async criar() {
      if (!this.validar()) return
      try {
        let documento_id = null

        // se o usuário selecionou arquivo, faz upload primeiro
        if (this.file) {
          const tipoInferido = inferirTipoArquivo(this.file.name)
          const meta = {
            nome: this.file.name,
            tipo: tipoInferido,
            empresa_id: Number(this.form.empresa_id),
            contrato_id: null, // ainda sem id do contrato
          }
          const uploaded = await contratosService.uploadDocumento(this.file, meta)
          if (uploaded && uploaded.id_documento) {
            documento_id = uploaded.id_documento
          } else {
            console.warn('[ModalNovoContrato] upload falhou, criando contrato sem documento')
          }
        }

        const payload = this.buildPayloadCreate(documento_id)
        console.log('[ModalNovoContrato] criar payload:', payload)
        const saved = await this.store.criarContrato(payload)
        if (saved) {
          this.$emit('save', saved)
          this.emitClose()
        } else {
          // fallback: emitir payload para pai
          console.warn('[ModalNovoContrato] criação falhou (API). Emitindo payload localmente.')
          this.$emit('save', payload)
          this.emitClose()
        }
      } catch (e) {
        console.error('[ModalNovoContrato] erro criar:', e)
      }
    },

    async salvarEdicao() {
      if (!this.validar()) return
      const id = this.value.id_contrato
      if (!id) {
        console.error('[ModalNovoContrato] id_contrato ausente ao editar', this.value)
        return
      }

      try {
        // se selecionou novo arquivo -> upload e atualizar contrato com novo documento_id
        if (this.file) {
          const tipoInferido = inferirTipoArquivo(this.file.name)
          const meta = {
            nome: this.file.name,
            tipo: tipoInferido,
            empresa_id: Number(this.form.empresa_id),
            contrato_id: id,
          }
          const uploaded = await contratosService.uploadDocumento(this.file, meta)
          if (uploaded && uploaded.id_documento) {
            const novoDocId = uploaded.id_documento

            // atualizar contrato com novo documento_id
            const payload = {
              valor_final: Number(this.form.valor_final ?? 0),
              data_assinatura: this.form.data_assinatura ?? null,
              status: this.form.status,
              observacoes: this.form.observacoes ?? '',
              documento_id: novoDocId,
            }
            console.log(`[ModalNovoContrato] atualizar id_contrato=${id} payload:`, payload)
            const updated = await this.store.atualizarContrato(id, payload)
            if (updated) {
              // se existia documento antigo, deletar
              if (this.value.documento_id && this.value.documento_id !== novoDocId) {
                const removed = await contratosService.removerDocumento(this.value.documento_id)
                if (!removed) {
                  console.warn(
                    '[ModalNovoContrato] não foi possível remover documento antigo:',
                    this.value.documento_id,
                  )
                }
              }
              this.$emit('save', updated)
              this.emitClose()
              return
            } else {
              console.warn('[ModalNovoContrato] atualização falhou (API). Emitindo payload localmente.')
              this.$emit('save', { id_contrato: id, documento_id: novoDocId, ...payload })
              this.emitClose()
              return
            }
          } else {
            console.warn('[ModalNovoContrato] upload do novo arquivo falhou; abortando substituição.')
            // decide: continuar com atualização sem novo documento? aqui não fazemos alteração de documento
          }
        }

        // sem troca de arquivo: apenas atualizar campos do contrato (preservar documento_id)
        const payload = {
          valor_final: Number(this.form.valor_final ?? 0),
          data_assinatura: this.form.data_assinatura ?? null,
          status: this.form.status,
          observacoes: this.form.observacoes ?? '',
        }
        console.log(`[ModalNovoContrato] atualizar id_contrato=${id} payload:`, payload)
        const updated = await this.store.atualizarContrato(id, payload)
        if (updated) {
          this.$emit('save', updated)
          this.emitClose()
        } else {
          console.warn('[ModalNovoContrato] atualização falhou (API). Emitindo payload localmente.')
          this.$emit('save', { id_contrato: id, ...payload })
          this.emitClose()
        }
      } catch (e) {
        console.error('[ModalNovoContrato] erro salvarEdicao:', e)
      }
    },

    async loadDocumentoInfo(id_documento) {
      try {
        const d = await contratosService.getDocumento(id_documento)
        this.documentoInfo = d || null
      } catch (e) {
        console.warn('[ModalNovoContrato] erro loadDocumentoInfo:', e)
        this.documentoInfo = null
      }
    },
  },
}

/**
 * Inferir tipo conforme enum do backend:
 * 'planilha', 'relatorio', 'pdf', 'imagem', 'outro'
 * Simples heurística pelo sufixo do nome do arquivo.
 */
function inferirTipoArquivo(filename = '') {
  const name = String(filename).toLowerCase()
  if (name.endsWith('.pdf')) return 'pdf'
  if (name.endsWith('.xls') || name.endsWith('.xlsx') || name.endsWith('.csv')) return 'planilha'
  if (name.endsWith('.doc') || name.endsWith('.docx')) return 'relatorio'
  if (name.endsWith('.png') || name.endsWith('.jpg') || name.endsWith('.jpeg') || name.endsWith('.gif'))
    return 'imagem'
  return 'outro'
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
  padding: 24px;
  width: 560px;
  max-width: 94vw;
  border-radius: 12px;
  color: white;
  border: 1px solid #475569;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: calc(100vh - 120px);
  overflow: auto;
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
.msg-erro {
  color: #ff6b6b;
  font-size: 0.8rem;
  margin-top: -6px;
}
.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 8px;
}
.btn-cancelar {
  background: #64748b;
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  color: #fff;
}
.btn-salvar {
  background: #14bfa4;
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  color: #11343e;
}

@media (max-width: 600px) {
  .modal-card {
    padding: 16px;
    width: 92vw;
  }
}
</style>
