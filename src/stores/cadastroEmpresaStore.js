import { defineStore } from 'pinia'
import { cadastrarEmpresa } from '@/services/cadastroEmpresaService'

export const useCadastroEmpresaStore = defineStore('cadastroEmpresa', {
  state: () => ({
    form: {
      razaoSocial: '',
      nomeFantasia: '',
      cnpj: '',
      logradouro: '',
      numero: '',
      bairro: '',
      cidade: '',
      uf: '',
      cep: '',
      telefoneEmpresa: '',
      emailEmpresa: '',
      // Representante
      nomeRepresentante: '',
      cpfRepresentante: '',
      telefoneRepresentante: '',
      emailRepresentante: '',
      // Arquivos
      documentos: [],
    },
    isSubmitting: false,
    submissionError: null,
  }),

  actions: {
    async cadastrarEmpresa() {
      this.isSubmitting = true
      this.submissionError = null

      try {
        // --- ETAPA 1: CADASTRAR EMPRESA ---
        const payloadEmpresa = {
          razao_social: this.form.razaoSocial,
          nome_fantasia: this.form.nomeFantasia,
          cnpj: this.form.cnpj, // Envia formatado conforme sua preferência
          logradouro: this.form.logradouro,
          numero: this.form.numero,
          bairro: this.form.bairro,
          cidade: this.form.cidade,
          uf: this.form.uf,
          cep: this.form.cep.replace(/\D/g, ''),
          telefone: this.form.telefoneEmpresa.replace(/\D/g, ''),
          email: this.form.emailEmpresa,
        }

        console.log('1. Enviando Empresa:', payloadEmpresa)
        const responseEmpresa = await cadastrarEmpresa.criarRegistroEmpresa(payloadEmpresa)

        // CORREÇÃO CRÍTICA:
        // Se a API retornar um array, pegamos o primeiro item. Se for objeto, usamos direto.
        // O responseEmpresa JÁ É O DADO (pois api.js faz response.json())
        const dadosEmpresa = Array.isArray(responseEmpresa) ? responseEmpresa[0] : responseEmpresa
        const idEmpresa = dadosEmpresa.id_empresa || dadosEmpresa.id

        if (!idEmpresa) {
          throw new Error('Empresa criada, mas ID não retornado. Processo abortado.')
        }
        console.log('Empresa criada! ID:', idEmpresa)

        // --- ETAPA 2: CADASTRAR REPRESENTANTE ---
        const payloadRepresentante = {
          id_empresa: idEmpresa, // VINCULA O REPRESENTANTE À EMPRESA
          nome: this.form.nomeRepresentante,
          cpf: this.form.cpfRepresentante.replace(/\D/g, ''),
          contato: this.form.telefoneRepresentante.replace(/\D/g, ''),
          email: this.form.emailRepresentante,
        }

        console.log('2. Enviando Representante:', payloadRepresentante)
        await cadastrarEmpresa.cadastrarRepresentante(payloadRepresentante)
        console.log('Representante cadastrado com sucesso.')

        // --- ETAPA 3: UPLOAD DE DOCUMENTOS ---
        if (this.form.documentos.length > 0) {
          console.log('3. Iniciando Upload de Documentos...')
          const uploadPromises = this.form.documentos.map(doc => {
             const categoriaFinal = doc.category === 'outros' ? doc.otherCategoryName : doc.category
             return cadastrarEmpresa.uploadDocumento(doc.file, categoriaFinal, idEmpresa)
          })
          await Promise.all(uploadPromises)
        }

        this.resetForm()
        return dadosEmpresa

      } catch (error) {
        console.error('Erro no fluxo:', error)
        if (error.response) {
            this.submissionError = `Erro da API: ${JSON.stringify(error.response.data || error.message)}`
        } else {
            this.submissionError = error.message || 'Erro desconhecido'
        }
        throw error
      } finally {
        this.isSubmitting = false
      }
    },

    resetForm() {
      this.form = {
        razaoSocial: '',
        nomeFantasia: '',
        cnpj: '',
        logradouro: '',
        numero: '',
        bairro: '',
        cidade: '',
        uf: '',
        cep: '',
        telefoneEmpresa: '',
        emailEmpresa: '',
        nomeRepresentante: '',
        cpfRepresentante: '',
        telefoneRepresentante: '',
        emailRepresentante: '',
        documentos: [],
      }
      this.submissionError = null
    },
  },
})