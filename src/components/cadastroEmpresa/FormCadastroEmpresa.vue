<template>
  <div class="form-container pt-4">
    <form @submit.prevent="onSubmit" novalidate>
      <div class="form-layout">
        <div class="form-fields">
          <fieldset class="form-section">
            <legend class="section-title">Dados da Empresa</legend>
            <div class="row">
              <div class="col-md-6 mb-3">
                <label for="razaoSocial" class="form-label">Razão Social</label>
                <input
                  type="text"
                  id="razaoSocial"
                  class="form-control"
                  :class="{ 'is-invalid': errors.razaoSocial }"
                  v-model="form.razaoSocial"
                  placeholder="Insira a razão social"
                />
                <div v-if="errors.razaoSocial" class="invalid-feedback">
                  {{ errors.razaoSocial }}
                </div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="nomeFantasia" class="form-label">Nome Fantasia</label>
                <input
                  type="text"
                  id="nomeFantasia"
                  class="form-control"
                  :class="{ 'is-invalid': errors.nomeFantasia }"
                  v-model="form.nomeFantasia"
                  placeholder="Insira o nome fantasia"
                />
                <div v-if="errors.nomeFantasia" class="invalid-feedback">
                  {{ errors.nomeFantasia }}
                </div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="cnpj" class="form-label">CNPJ</label>
                <input
                  type="text"
                  id="cnpj"
                  class="form-control"
                  :class="{ 'is-invalid': errors.cnpj }"
                  v-model="form.cnpj"
                  @input="formatCnpj"
                  placeholder="00.000.000/0000-00"
                />
                <div v-if="errors.cnpj" class="invalid-feedback">{{ errors.cnpj }}</div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="logradouro" class="form-label">Logradouro</label>
                <input
                  type="text"
                  id="logradouro"
                  class="form-control"
                  :class="{ 'is-invalid': errors.logradouro }"
                  v-model="form.logradouro"
                  placeholder="Rua, Avenida, etc."
                />
                <div v-if="errors.logradouro" class="invalid-feedback">{{ errors.logradouro }}</div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="numero" class="form-label">Número</label>
                <input
                  type="text"
                  id="numero"
                  class="form-control"
                  :class="{ 'is-invalid': errors.numero }"
                  v-model="form.numero"
                  placeholder="Nº"
                />
                <div v-if="errors.numero" class="invalid-feedback">{{ errors.numero }}</div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="bairro" class="form-label">Bairro</label>
                <input
                  type="text"
                  id="bairro"
                  class="form-control"
                  :class="{ 'is-invalid': errors.bairro }"
                  v-model="form.bairro"
                  placeholder="Bairro"
                />
                <div v-if="errors.bairro" class="invalid-feedback">{{ errors.bairro }}</div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="uf" class="form-label">UF</label>
                <div class="custom-select" ref="ufSelect">
                  <div
                    class="select-trigger"
                    :class="{ open: ufDropdownOpen, 'is-invalid': errors.uf }"
                    @click="toggleUfDropdown"
                  >
                    {{ form.uf ? form.uf : 'Selecione um estado' }}
                  </div>
                  <transition name="fade">
                    <div v-if="ufDropdownOpen" class="options-container">
                      <input
                        type="text"
                        class="search-input"
                        v-model="ufSearchQuery"
                        placeholder="Buscar estado ou sigla..."
                        ref="ufSearchInput"
                        @click.stop
                      />
                      <div
                        v-for="estado in filteredEstados"
                        :key="estado.id"
                        class="option-item"
                        @click="selectUf(estado)"
                      >
                        {{ estado.sigla }}
                      </div>
                      <div v-if="filteredEstados.length === 0" class="option-item disabled">
                        Nenhum estado encontrado
                      </div>
                    </div>
                  </transition>
                </div>
                <div v-if="errors.uf" class="invalid-feedback">{{ errors.uf }}</div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="cidade" class="form-label">Cidade</label>
                <div class="custom-select" :class="{ disabled: !form.uf }" ref="cidadeSelect">
                  <div
                    class="select-trigger"
                    :class="{ open: cidadeDropdownOpen, 'is-invalid': errors.cidade }"
                    @click="toggleCidadeDropdown"
                  >
                    {{
                      form.cidade
                        ? form.cidade
                        : form.uf
                          ? 'Selecione uma cidade'
                          : 'Primeiro, selecione um estado'
                    }}
                  </div>
                  <transition name="fade">
                    <div v-if="cidadeDropdownOpen && form.uf" class="options-container">
                      <input
                        type="text"
                        class="search-input"
                        v-model="cidadeSearchQuery"
                        placeholder="Buscar cidade..."
                        ref="cidadeSearchInput"
                        @click.stop
                      />
                      <div
                        v-for="cidade in filteredCidades"
                        :key="cidade.id"
                        class="option-item"
                        @click="selectCidade(cidade)"
                      >
                        {{ cidade.nome }}
                      </div>
                      <div v-if="filteredCidades.length === 0" class="option-item disabled">
                        Nenhuma ci@/stores/cadastroEmpresa
                      </div>
                    </div>
                  </transition>
                </div>
                <div v-if="errors.cidade" class="invalid-feedback">{{ errors.cidade }}</div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="cep" class="form-label">CEP</label>
                <input
                  type="text"
                  id="cep"
                  class="form-control"
                  :class="{ 'is-invalid': errors.cep }"
                  v-model="form.cep"
                  @input="formatCep"
                  placeholder="00000-000"
                />
                <div v-if="errors.cep" class="invalid-feedback">{{ errors.cep }}</div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="telefoneEmpresa" class="form-label">Telefone para contato</label>
                <input
                  type="tel"
                  id="telefoneEmpresa"
                  class="form-control"
                  :class="{ 'is-invalid': errors.telefoneEmpresa }"
                  v-model="form.telefoneEmpresa"
                  @input="formatTelefone('telefoneEmpresa')"
                  placeholder="(00) 00000-0000"
                />
                <div v-if="errors.telefoneEmpresa" class="invalid-feedback">
                  {{ errors.telefoneEmpresa }}
                </div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="emailEmpresa" class="form-label">E-mail para contato</label>
                <input
                  type="email"
                  id="emailEmpresa"
                  class="form-control"
                  :class="{ 'is-invalid': errors.emailEmpresa }"
                  v-model="form.emailEmpresa"
                  placeholder="contato@empresa.com"
                />
                <div v-if="errors.emailEmpresa" class="invalid-feedback">
                  {{ errors.emailEmpresa }}
                </div>
              </div>
            </div>
          </fieldset>

          <fieldset class="form-section">
            <legend class="section-title">Informações do Representante Legal</legend>
            <div class="row">
              <div class="col-md-6 mb-3">
                <label for="nomeRepresentante" class="form-label">Nome do representante</label>
                <input
                  type="text"
                  id="nomeRepresentante"
                  class="form-control"
                  :class="{ 'is-invalid': errors.nomeRepresentante }"
                  v-model="form.nomeRepresentante"
                  placeholder="Insira o nome do representante"
                />
                <div v-if="errors.nomeRepresentante" class="invalid-feedback">
                  {{ errors.nomeRepresentante }}
                </div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="cpfRepresentante" class="form-label">CPF</label>
                <input
                  type="text"
                  id="cpfRepresentante"
                  class="form-control"
                  :class="{ 'is-invalid': errors.cpfRepresentante }"
                  v-model="form.cpfRepresentante"
                  @input="formatCpf"
                  placeholder="000.000.000-00"
                />
                <div v-if="errors.cpfRepresentante" class="invalid-feedback">
                  {{ errors.cpfRepresentante }}
                </div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="telefoneRepresentante" class="form-label">Telefone para contato</label>
                <input
                  type="tel"
                  id="telefoneRepresentante"
                  class="form-control"
                  :class="{ 'is-invalid': errors.telefoneRepresentante }"
                  v-model="form.telefoneRepresentante"
                  @input="formatTelefone('telefoneRepresentante')"
                  placeholder="(00) 00000-0000"
                />
                <div v-if="errors.telefoneRepresentante" class="invalid-feedback">
                  {{ errors.telefoneRepresentante }}
                </div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="emailRepresentante" class="form-label">E-mail para contato</label>
                <input
                  type="email"
                  id="emailRepresentante"
                  class="form-control"
                  :class="{ 'is-invalid': errors.emailRepresentante }"
                  v-model="form.emailRepresentante"
                  placeholder="representante@email.com"
                />
                <div v-if="errors.emailRepresentante" class="invalid-feedback">
                  {{ errors.emailRepresentante }}
                </div>
              </div>
            </div>
          </fieldset>
        </div>

        <div class="document-upload">
          <h3 class="section-title">Documentação (Obrigatório)</h3>
          <label for="file-upload" class="upload-box" :class="{ 'is-invalid': errors.documentos }">
            <div v-if="form.documentos.length === 0" class="upload-placeholder">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="64"
                height="64"
                fill="currentColor"
                class="bi bi-cloud-arrow-up-fill"
                viewBox="0 0 16 16"
              >
                <path
                  d="M8 2a5.53 5.53 0 0 0-3.594 1.342c-.766.66-1.321 1.52-1.464 2.383C1.266 6.095 0 7.555 0 9.318 0 11.366 1.708 13 3.781 13h8.906C14.502 13 16 11.57 16 9.773c0-1.636-1.242-2.969-2.834-3.194C12.923 3.999 10.69 2 8 2zm2.354 5.146a.5.5 0 0 1-.708.708L8.5 6.707V10.5a.5.5 0 0 1-1 0V6.707L6.354 7.854a.5.5 0 1 1-.708-.708l2-2a.5.5 0 0 1 .708 0l2 2z"
                />
              </svg>
            </div>
            <div v-else class="file-list">
              <div v-for="doc in form.documentos" :key="doc.name" class="file-name">
                {{ doc.name }}
              </div>
            </div>
          </label>
          <input
            id="file-upload"
            type="file"
            @change="handleFileUpload"
            hidden
            ref="fileInputRef"
            multiple
          />
          <button type="button" class="btn btn-upload mt-3" @click="triggerFileUpload">
            Anexar
          </button>
          <div v-if="errors.documentos" class="invalid-feedback mt-2">{{ errors.documentos }}</div>
          <div class="form-actions-wrapper">
            <div v-if="submissionError" class="error-message">
              <div class="error-message-box">
                <strong>Ocorreu um erro:</strong> {{ submissionError }}
              </div>
            </div>
            <div class="action-buttons">
              <button type="button" class="btn btn-cancel" @click="onReset">Cancelar</button>
              <button type="submit" class="btn btn-submit" :disabled="isSubmitting">
                {{ isSubmitting ? 'Enviando...' : 'Finalizar Cadastro' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<script>
import { useCadastroStore } from '@/stores/cadastroEmpresaStore'

export default {
  data() {
    return {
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
        nomeRepresentante: '',
        cpfRepresentante: '',
        telefoneRepresentante: '',
        emailRepresentante: '',
        documentos: [],
      },
      errors: {},
      initialFormState: null,
      estados: [],
      cidades: [],
      ufDropdownOpen: false,
      cidadeDropdownOpen: false,
      ufSearchQuery: '',
      cidadeSearchQuery: '',
      cadastroStore: null,
    }
  },
  computed: {
    isSubmitting() {
      return this.cadastroStore ? this.cadastroStore.isSubmitting : false
    },
    submissionError() {
      return this.cadastroStore ? this.cadastroStore.submissionError : null
    },
    filteredEstados() {
      if (!this.ufSearchQuery) {
        return this.estados
      }
      const searchQuery = this.ufSearchQuery
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
      return this.estados.filter((estado) => {
        const normalizedEstado = estado.nome
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
        const normalizedSigla = estado.sigla.toLowerCase()
        return normalizedEstado.includes(searchQuery) || normalizedSigla.includes(searchQuery)
      })
    },
    filteredCidades() {
      if (!this.cidadeSearchQuery) {
        return this.cidades
      }
      const searchQuery = this.cidadeSearchQuery
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
      return this.cidades.filter((cidade) => {
        const normalizedCidade = cidade.nome
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
        return normalizedCidade.includes(searchQuery)
      })
    },
  },
  methods: {
    // --- MÉTODOS DE VALIDAÇÃO E FORMATAÇÃO ---

    isValidEmail(email) {
      if (!email) return false
      const re = /^\S+@\S+\.\S+$/
      return re.test(String(email).toLowerCase())
    },

    isValidCpf(cpf) {
      if (!cpf) return false
      const digits = cpf.replace(/\D/g, '')
      if (digits.length !== 11 || /^(\d)\1+$/.test(digits)) return false
      const calcCheck = (len) => {
        let sum = 0
        for (let i = 0; i < len; i++) {
          sum += parseInt(digits[i]) * (len + 1 - i)
        }
        const rest = (sum * 10) % 11
        return rest === 10 ? 0 : rest
      }
      return calcCheck(9) === parseInt(digits[9]) && calcCheck(10) === parseInt(digits[10])
    },

    isValidCnpj(cnpj) {
      if (!cnpj) return false
      const digits = cnpj.replace(/\D/g, '')
      if (digits.length !== 14 || /^(\d)\1+$/.test(digits)) return false

      const calc = (slice) => {
        let n = 0
        let i = slice.length - 7
        for (let s of slice) {
          n += Number(s) * i--
          if (i < 2) i = 9
        }
        const d = 11 - (n % 11)
        return d > 9 ? 0 : d
      }

      return calc(digits.slice(0, 12)) == digits[12] && calc(digits.slice(0, 13)) == digits[13]
    },

    formatCpf() {
      let digits = this.form.cpfRepresentante.replace(/\D/g, '')
      if (digits.length > 11) digits = digits.slice(0, 11)

      digits = digits.replace(/(\d{3})(\d)/, '$1.$2')
      digits = digits.replace(/(\d{3})(\d)/, '$1.$2')
      digits = digits.replace(/(\d{3})(\d{1,2})$/, '$1-$2')

      this.form.cpfRepresentante = digits
      if (this.errors.cpfRepresentante) delete this.errors.cpfRepresentante
    },

    formatCnpj() {
      let digits = this.form.cnpj.replace(/\D/g, '')
      if (digits.length > 14) digits = digits.slice(0, 14)

      digits = digits.replace(/^(\d{2})(\d)/, '$1.$2')
      digits = digits.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      digits = digits.replace(/\.(\d{3})(\d)/, '.$1/$2')
      digits = digits.replace(/(\d{4})(\d)/, '$1-$2')

      this.form.cnpj = digits
      if (this.errors.cnpj) delete this.errors.cnpj
    },

    formatCep() {
      let digits = this.form.cep.replace(/\D/g, '')
      if (digits.length > 8) digits = digits.slice(0, 8)

      digits = digits.replace(/(\d{5})(\d)/, '$1-$2')
      this.form.cep = digits
      if (this.errors.cep) delete this.errors.cep
    },

    formatTelefone(fieldName) {
      let digits = this.form[fieldName].replace(/\D/g, '')
      if (digits.length > 11) digits = digits.slice(0, 11)

      if (digits.length > 10) {
        digits = digits.replace(/^(\d\d)(\d{5})(\d{4}).*/, '($1) $2-$3')
      } else if (digits.length > 5) {
        digits = digits.replace(/^(\d\d)(\d{4})(\d{0,4}).*/, '($1) $2-$3')
      } else if (digits.length > 2) {
        digits = digits.replace(/^(\d\d)(\d{0,5}).*/, '($1) $2')
      } else {
        digits = digits.replace(/^(\d*)/, '($1')
      }
      this.form[fieldName] = digits
      if (this.errors[fieldName]) delete this.errors[fieldName]
    },

    validateForm() {
      this.errors = {}

      // Validações Empresa
      if (!this.form.razaoSocial.trim()) this.errors.razaoSocial = 'Razão Social é obrigatória.'
      if (!this.form.nomeFantasia.trim()) this.errors.nomeFantasia = 'Nome Fantasia é obrigatório.'
      if (!this.form.cnpj) this.errors.cnpj = 'CNPJ é obrigatório.'
      else if (!this.isValidCnpj(this.form.cnpj)) this.errors.cnpj = 'CNPJ inválido.'
      if (!this.form.logradouro.trim()) this.errors.logradouro = 'Logradouro é obrigatório.'
      if (!this.form.numero.trim()) this.errors.numero = 'Número é obrigatório.'
      if (!this.form.bairro.trim()) this.errors.bairro = 'Bairro é obrigatório.'
      if (!this.form.uf) this.errors.uf = 'UF é obrigatório.'
      if (!this.form.cidade) this.errors.cidade = 'Cidade é obrigatória.'
      if (!this.form.cep) this.errors.cep = 'CEP é obrigatório.'
      else if (this.form.cep.replace(/\D/g, '').length !== 8) this.errors.cep = 'CEP inválido.'
      if (!this.form.telefoneEmpresa) this.errors.telefoneEmpresa = 'Telefone é obrigatório.'
      else if (this.form.telefoneEmpresa.replace(/\D/g, '').length < 10)
        this.errors.telefoneEmpresa = 'Telefone inválido.'
      if (!this.form.emailEmpresa) this.errors.emailEmpresa = 'E-mail é obrigatório.'
      else if (!this.isValidEmail(this.form.emailEmpresa))
        this.errors.emailEmpresa = 'Formato de e-mail inválido.'

      // Validações Representante
      if (!this.form.nomeRepresentante.trim())
        this.errors.nomeRepresentante = 'Nome do representante é obrigatório.'
      if (!this.form.cpfRepresentante) this.errors.cpfRepresentante = 'CPF é obrigatório.'
      else if (!this.isValidCpf(this.form.cpfRepresentante))
        this.errors.cpfRepresentante = 'CPF inválido.'
      if (!this.form.telefoneRepresentante)
        this.errors.telefoneRepresentante = 'Telefone do representante é obrigatório.'
      else if (this.form.telefoneRepresentante.replace(/\D/g, '').length < 10)
        this.errors.telefoneRepresentante = 'Telefone inválido.'
      if (!this.form.emailRepresentante)
        this.errors.emailRepresentante = 'E-mail do representante é obrigatório.'
      else if (!this.isValidEmail(this.form.emailRepresentante))
        this.errors.emailRepresentante = 'Formato de e-mail inválido.'

      // Validação Documento
      if (this.form.documentos.length === 0) {
        this.errors.documentos = 'O anexo de pelo menos um documento é obrigatório.'
      }

      return Object.keys(this.errors).length === 0
    },

    // --- MÉTODOS DE FUNCIONALIDADE ---

    async onSubmit() {
      if (!this.validateForm()) {
        return
      }

      try {
        const responseData = await this.cadastroStore.cadastrarEmpresa(this.form)
        alert('Cadastro finalizado com sucesso!')
        this.onReset()
        console.log('Empresa cadastrada:', responseData)
      } catch (error) {
        console.error('Falha no envio do formulário a partir do componente. ' + error)
      }
    },

    toggleUfDropdown() {
      this.ufDropdownOpen = !this.ufDropdownOpen
      this.cidadeDropdownOpen = false
      if (this.ufDropdownOpen) {
        this.$nextTick(() => {
          this.$refs.ufSearchInput.focus()
        })
      }
    },

    toggleCidadeDropdown() {
      if (!this.form.uf) return
      this.cidadeDropdownOpen = !this.cidadeDropdownOpen
      this.ufDropdownOpen = false
      if (this.cidadeDropdownOpen) {
        this.$nextTick(() => {
          this.$refs.cidadeSearchInput.focus()
        })
      }
    },

    selectUf(estado) {
      this.form.uf = estado.sigla
      if (this.errors.uf) delete this.errors.uf
      this.ufDropdownOpen = false
      this.ufSearchQuery = ''
      this.carregarCidades()
    },

    selectCidade(cidade) {
      this.form.cidade = cidade.nome
      if (this.errors.cidade) delete this.errors.cidade
      this.cidadeDropdownOpen = false
      this.cidadeSearchQuery = ''
    },

    closeDropdowns() {
      this.ufDropdownOpen = false
      this.cidadeDropdownOpen = false
    },

    async carregarEstados() {
      try {
        const response = await fetch(
          'https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome',
        )
        this.estados = await response.json()
      } catch (error) {
        console.error('Erro ao buscar estados:', error)
      }
    },

    async carregarCidades() {
      this.form.cidade = ''
      this.cidades = []
      this.cidadeSearchQuery = ''
      if (!this.form.uf) return
      try {
        const response = await fetch(
          `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${this.form.uf}/municipios`,
        )
        this.cidades = await response.json()
      } catch (error) {
        console.error('Erro ao buscar cidades:', error)
      }
    },

    triggerFileUpload() {
      this.$refs.fileInputRef.click()
    },

    handleFileUpload(event) {
      this.form.documentos.push(...event.target.files)
      if (this.errors.documentos) delete this.errors.documentos
    },

    onReset() {
      Object.assign(this.form, this.initialFormState)
      this.form.documentos = []
      this.errors = {}
      this.cidades = []
      this.ufSearchQuery = ''
      this.cidadeSearchQuery = ''
      if (this.$refs.fileInputRef) {
        this.$refs.fileInputRef.value = ''
      }
    },

    handleClickOutside(event) {
      const isOutsideUf = this.$refs.ufSelect && !this.$refs.ufSelect.contains(event.target)
      const isOutsideCidade =
        this.$refs.cidadeSelect && !this.$refs.cidadeSelect.contains(event.target)
      if (isOutsideUf && isOutsideCidade) {
        this.closeDropdowns()
      }
    },
  },
  created() {
    this.cadastroStore = useCadastroStore()
    this.initialFormState = JSON.parse(JSON.stringify(this.form))
    this.carregarEstados()
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside)
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside)
  },
}
</script>

<style scoped>
form {
  background-color: rgba(30, 41, 59, 0.75);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  padding: 2.5rem 0;
  border-radius: 16px;
  border: 1px solid rgba(51, 65, 85, 0.7);
  box-shadow:
    0 10px 15px -3px rgb(0 0 0 / 0.1),
    0 4px 6px -4px rgb(0 0 0 / 0.1);
}

.form-layout {
  display: flex;
  flex-wrap: wrap;
  gap: 2.5rem;
  justify-content: space-between;
  max-width: 1600px;
  margin: 0 auto;
  padding: 0 2rem;
}

.form-fields {
  flex: 2;
  min-width: 300px;
  display: flex;
  gap: 2.5rem;
}

.form-fields .form-section {
  flex: 1;
  min-width: 0;
}

.document-upload {
  flex: 1;
  min-width: 280px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.section-title {
  font-size: 1.1rem;
  font-weight: 500;
  color: #94a3b8;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #334155;
}

.form-label {
  color: #94a3b8;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.form-control {
  background-color: rgba(51, 65, 85, 0.5);
  border: 1px solid #475569;
  color: #e2e8f0;
  border-radius: 8px;
  padding: 0.75rem 1rem;
}

.form-control:focus {
  background-color: rgba(51, 65, 85, 0.7);
  color: #e2e8f0;
  border-color: #22d3ee;
  box-shadow: 0 0 0 0.25rem rgba(34, 211, 238, 0.25);
}

.form-control::placeholder {
  color: #64748b;
}

.custom-select {
  position: relative;
  width: 100%;
}

.custom-select.disabled .select-trigger {
  background-color: rgba(51, 65, 85, 0.3);
  cursor: not-allowed;
  color: #64748b;
}

.select-trigger {
  display: flex;
  align-items: center;
  background-color: rgba(51, 65, 85, 0.5);
  border: 1px solid #475569;
  color: #e2e8f0;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  cursor: pointer;
  transition: border-color 0.2s;
  user-select: none;
}

.select-trigger:after {
  content: '';
  display: block;
  width: 10px;
  height: 10px;
  border-right: 2px solid #94a3b8;
  border-bottom: 2px solid #94a3b8;
  transform: rotate(45deg);
  margin-left: auto;
  transition: transform 0.3s ease;
}

.select-trigger.open {
  border-color: #22d3ee;
}

.select-trigger.open:after {
  transform: rotate(225deg);
}

.options-container {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  z-index: 100;
  background-color: #334155;
  border: 1px solid #475569;
  border-radius: 8px;
  max-height: 250px;
  overflow-y: auto;
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.2);
}

.option-item {
  padding: 0.75rem 1rem;
  color: #e2e8f0;
  cursor: pointer;
  transition: background-color 0.2s;
}

.option-item:hover {
  background-color: #475569;
}

.option-item.disabled {
  color: #64748b;
  cursor: default;
}

.option-item.disabled:hover {
  background-color: transparent;
}

.search-input {
  width: calc(100% - 2rem);
  margin: 0.5rem 1rem;
  padding: 0.5rem 0.75rem;
  background-color: #1e293b;
  border: 1px solid #475569;
  border-radius: 6px;
  color: #e2e8f0;
  outline: none;
}

.search-input:focus {
  border-color: #22d3ee;
}

.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-5px);
}

.options-container::-webkit-scrollbar {
  width: 8px;
}

.options-container::-webkit-scrollbar-track {
  background: #1e293b;
  border-radius: 8px;
}

.options-container::-webkit-scrollbar-thumb {
  background-color: #475569;
  border-radius: 8px;
}

.options-container::-webkit-scrollbar-thumb:hover {
  background-color: #64748b;
}

.upload-box {
  width: 100%;
  height: 200px;
  border: 2px dashed #475569;
  border-radius: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition:
    border-color 0.3s,
    background-color 0.3s;
  background-color: rgba(51, 65, 85, 0.5);
}

.upload-box:hover {
  border-color: #22d3ee;
  background-color: #475569;
}

.form-actions-wrapper {
  width: 100%;
  margin-top: auto;
  padding-top: 1.5rem;
}

.action-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  width: 100%;
  padding-top: 1.5rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-upload {
  background-color: #22d3ee;
  color: #0f172a;
  width: 100%;
}

.btn-upload:hover {
  background-color: #67e8f9;
  transform: translateY(-2px);
}

.btn-cancel {
  background-color: #64748b;
  color: #e2e8f0;
}

.btn-cancel:hover {
  background-color: #94a3b8;
}

.btn-submit {
  background-color: #14b8a6;
  color: #fff;
}

.btn-submit:hover {
  background-color: #2dd4bf;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(20, 184, 166, 0.3);
}

.btn-submit:disabled {
  background-color: #555;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.row {
  --bs-gutter-x: 1.5rem;
}

.error-message {
  width: 100%;
  margin-bottom: 1.5rem;
  color: #f87171;
  text-align: center;
}

.error-message-box {
  background-color: #450a0a;
  border: 1px solid #7f1d1d;
  padding: 1rem;
  border-radius: 8px;
}

@media (max-width: 1200px) {
  .form-fields {
    flex-direction: column;
  }
}

/* ESTILOS ADICIONAIS PARA FEEDBACK DE VALIDAÇÃO */
.is-invalid {
  border-color: #f87171 !important;
}

.upload-box.is-invalid {
  border-color: #f87171 !important;
  background-color: rgba(127, 29, 29, 0.2);
}

.select-trigger.is-invalid {
  border-color: #f87171 !important;
}

.invalid-feedback {
  color: #f87171;
  font-size: 0.8rem;
  margin-top: 0.25rem;
  width: 100%;
  text-align: left;
}
.file-list {
  text-align: center;
  font-size: 0.9rem;
  color: #94a3b8;
  padding: 1rem;
  overflow-y: auto;
  max-height: 100%;
}

.file-name {
  margin-bottom: 0.5rem;
}
</style>
