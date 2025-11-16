<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-card">
      <h3>Novo Contrato</h3>

      <!-- Empresa -->
      <label>Empresa:</label>
      <select
        v-model="form.empresa_id"
        class="modal-input"
        :class="{ erro: erro.empresa_id }"
      >
        <option disabled value="">Selecione a empresa</option>
        <option v-for="empresa in empresas" :key="empresa.id" :value="empresa.id">
          {{ empresa.nome }}
        </option>
      </select>
      <small v-if="erro.empresa_id" class="msg-erro">Campo obrigatório</small>

      <!-- Proposta -->
      <label>Proposta:</label>
      <select
        v-model="form.proposta_id"
        class="modal-input"
        :class="{ erro: erro.proposta_id }"
      >
        <option disabled value="">Selecione a proposta</option>
        <option v-for="proposta in propostas" :key="proposta.id" :value="proposta.id">
          {{ proposta.titulo }}
        </option>
      </select>
      <small v-if="erro.proposta_id" class="msg-erro">Campo obrigatório</small>

      <!-- Valor Final -->
      <label>Valor Final:</label>
      <input
        type="number"
        step="0.01"
        v-model="form.valor_final"
        class="modal-input"
        :class="{ erro: erro.valor_final }"
        placeholder="Digite o valor final"
      />
      <small v-if="erro.valor_final" class="msg-erro">Campo obrigatório</small>

      <!-- Data de Assinatura -->
      <label>Data de Assinatura:</label>
      <input
        type="date"
        v-model="form.data_assinatura"
        class="modal-input"
      />

      <!-- Status -->
      <label>Status:</label>
      <select v-model="form.status" class="modal-input">
        <option value="rascunho">Rascunho</option>
        <option value="ativo">Ativo</option>
        <option value="suspenso">Suspenso</option>
        <option value="encerrado">Encerrado</option>
      </select>

      <!-- Observações -->
      <label>Observações:</label>
      <textarea
        v-model="form.observacoes"
        class="modal-input"
        rows="3"
        placeholder="Digite observações adicionais"
      ></textarea>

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
      form: {
        proposta_id: '',
        empresa_id: '',
        valor_final: '',
        data_assinatura: '',
        status: 'rascunho',
        observacoes: '',
      },
      erro: {
        proposta_id: false,
        empresa_id: false,
        valor_final: false,
      },

      // dados mockados apenas para teste local
      empresas: [
        { id: 1, nome: 'Climbe Investimentos' },
        { id: 2, nome: 'TechWave LTDA' },
        { id: 3, nome: 'JYP Entertainment' },
      ],
      propostas: [
        { id: 1, titulo: 'Proposta 1 - Consultoria' },
        { id: 2, titulo: 'Proposta 2 - Plano Premium' },
        { id: 3, titulo: 'Proposta 3 - Expansão Internacional' },
      ],
    }
  },

  /*
  // Código para integração:
  async mounted() {
    try {
      const [empresasData, propostasData] = await Promise.all([
        api.get('/empresas'),
        api.get('/propostas'),
      ])
      this.empresas = empresasData
      this.propostas = propostasData
    } catch (error) {
      console.warn('Erro ao buscar empresas/propostas:', error)
    }
  },
  */

  methods: {
    validar() {
      this.erro.proposta_id = !this.form.proposta_id
      this.erro.empresa_id = !this.form.empresa_id
      this.erro.valor_final = !this.form.valor_final

      return !(this.erro.proposta_id || this.erro.empresa_id || this.erro.valor_final)
    },

    async emitirSalvar() {
      if (!this.validar()) return

      // envia o contrato para a API
      try {
        console.log('[ModalNovoContrato] Dados enviados:', this.form)
        const salvo = await contratosService.salvar(this.form)
        console.log('[ModalNovoContrato] Resposta da API:', salvo)

        // preenche dados auxiliares p/ tabela
        const empresaSelecionada = this.empresas.find(e => e.id === Number(this.form.empresa_id))
        const propostaSelecionada = this.propostas.find(p => p.id === Number(this.form.proposta_id))

        const contratoFormatado = {
          ...this.form,
          id: salvo?.id_contrato || Math.floor(Math.random() * 1000),
          empresaNome: empresaSelecionada?.nome || 'Empresa Mock',
          propostaNome: propostaSelecionada?.titulo || 'Proposta Mock',
          data_assinatura: this.formatarData(this.form.data_assinatura),
        }

        this.$emit('save', contratoFormatado)
      } catch (error) {
        console.error('Erro ao salvar contrato:', error)
      }
    },

    formatarData(isoDate) {
      if (!isoDate) return ''
      const [ano, mes, dia] = isoDate.split('-')
      return `${dia}/${mes}/${ano}`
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
  gap: 12px;
}

.modal-input {
  background: #334155;
  border: 1px solid #475569;
  padding: 10px;
  border-radius: 8px;
  color: white;
  font-size: 0.95rem;
  resize: none;
}

.modal-input.erro {
  border-color: #ff6b6b;
}

.msg-erro {
  color: #ff6b6b;
  font-size: 0.8rem;
  margin-top: -8px;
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
  cursor: pointer;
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

  .modal-input {
    font-size: 0.9rem;
  }

  .btn-cancelar,
  .btn-salvar {
    font-size: 0.85rem;
    padding: 8px 14px;
  }
}
</style>
