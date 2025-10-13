<template>
  <div class="form-container">
    <form @submit.prevent="onSubmit" novalidate>
      <div class="form-layout">
        <div class="form-fields">
          <fieldset class="form-section">
            <legend class="section-title">Dados da Empresa</legend>
            <div class="row">
              <div class="col-md-6 mb-3">
                <label for="razaoSocial" class="form-label">Razão Social</label>
                <input type="text" id="razaoSocial" class="form-control" v-model="form.razaoSocial"
                  placeholder="Insira a razão social" required />
              </div>
              <div class="col-md-6 mb-3">
                <label for="nomeFantasia" class="form-label">Nome Fantasia</label>
                <input type="text" id="nomeFantasia" class="form-control" v-model="form.nomeFantasia"
                  placeholder="Insira o nome fantasia" required />
              </div>
              <div class="col-md-6 mb-3">
                <label for="cnpj" class="form-label">CNPJ</label>
                <input type="text" id="cnpj" class="form-control" v-model="form.cnpj" placeholder="Insira o CNPJ"
                  required />
              </div>
              <div class="col-md-6 mb-3">
                <label for="logradouro" class="form-label">Logradouro</label>
                <input type="text" id="logradouro" class="form-control" v-model="form.logradouro"
                  placeholder="Rua, Avenida, etc." required />
              </div>
              <div class="col-md-6 mb-3">
                <label for="numero" class="form-label">Número</label>
                <input type="text" id="numero" class="form-control" v-model="form.numero" placeholder="Nº" required />
              </div>
              <div class="col-md-6 mb-3">
                <label for="bairro" class="form-label">Bairro</label>
                <input type="text" id="bairro" class="form-control" v-model="form.bairro" placeholder="Bairro"
                  required />
              </div>

              <div class="col-md-6 mb-3">
                <label for="uf" class="form-label">UF</label>
                <div class="custom-select" ref="ufSelect">
                  <div class="select-trigger" :class="{ 'open': ufDropdownOpen }" @click="toggleUfDropdown">
                    {{ form.uf ? form.uf : 'Selecione um estado' }}
                  </div>
                  <transition name="fade">
                    <div v-if="ufDropdownOpen" class="options-container">
                      <input type="text" class="search-input" v-model="ufSearchQuery"
                        placeholder="Buscar estado ou sigla..." ref="ufSearchInput" @click.stop />
                      <div v-for="estado in filteredEstados" :key="estado.id" class="option-item"
                        @click="selectUf(estado)">
                        {{ estado.sigla }}
                      </div>
                      <div v-if="filteredEstados.length === 0" class="option-item disabled">
                        Nenhum estado encontrado
                      </div>
                    </div>
                  </transition>
                </div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="cidade" class="form-label">Cidade</label>
                <div class="custom-select" :class="{ 'disabled': !form.uf }" ref="cidadeSelect">
                  <div class="select-trigger" :class="{ 'open': cidadeDropdownOpen }" @click="toggleCidadeDropdown">
                    {{ form.cidade ? form.cidade : (form.uf ? 'Selecione uma cidade' : 'Primeiro, selecione um estado')
                    }}
                  </div>
                  <transition name="fade">
                    <div v-if="cidadeDropdownOpen && form.uf" class="options-container">
                      <input type="text" class="search-input" v-model="cidadeSearchQuery" placeholder="Buscar cidade..."
                        ref="cidadeSearchInput" @click.stop />
                      <div v-for="cidade in filteredCidades" :key="cidade.id" class="option-item"
                        @click="selectCidade(cidade)">
                        {{ cidade.nome }}
                      </div>
                      <div v-if="filteredCidades.length === 0" class="option-item disabled">
                        Nenhuma cidade encontrada
                      </div>
                    </div>
                  </transition>
                </div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="cep" class="form-label">CEP</label>
                <input type="text" id="cep" class="form-control" v-model="form.cep" placeholder="00000-000" required />
              </div>
              <div class="col-md-6 mb-3">
                <label for="telefoneEmpresa" class="form-label">Telefone para contato</label>
                <input type="tel" id="telefoneEmpresa" class="form-control" v-model="form.telefoneEmpresa"
                  placeholder="Insira o número para contato" />
              </div>
              <div class="col-md-6 mb-3">
                <label for="emailEmpresa" class="form-label">E-mail para contato</label>
                <input type="email" id="emailEmpresa" class="form-control" v-model="form.emailEmpresa"
                  placeholder="Insira o e-mail para contato" required />
              </div>
            </div>
          </fieldset>
          <fieldset class="form-section">
            <legend class="section-title">Informações do Representante Legal</legend>
            <div class="row">
              <div class="col-md-6 mb-3">
                <label for="nomeRepresentante" class="form-label">Nome do representante</label>
                <input type="text" id="nomeRepresentante" class="form-control" v-model="form.nomeRepresentante"
                  placeholder="Insira o nome do representante" required />
              </div>
              <div class="col-md-6 mb-3">
                <label for="cpfRepresentante" class="form-label">CPF</label>
                <input type="text" id="cpfRepresentante" class="form-control" v-model="form.cpfRepresentante"
                  placeholder="Insira o CPF do representante" required />
              </div>
              <div class="col-md-6 mb-3">
                <label for="telefoneRepresentante" class="form-label">Telefone para contato</label>
                <input type="tel" id="telefoneRepresentante" class="form-control" v-model="form.telefoneRepresentante"
                  placeholder="Insira o telefone do representante" />
              </div>
              <div class="col-md-6 mb-3">
                <label for="emailRepresentante" class="form-label">E-mail para contato</label>
                <input type="email" id="emailRepresentante" class="form-control" v-model="form.emailRepresentante"
                  placeholder="Insira o e-mail do representante" required />
              </div>
            </div>
          </fieldset>
        </div>

        <div class="document-upload">
          <h3 class="section-title">Documentação (Obrigatório)</h3>
          <label for="file-upload" class="upload-box">
            <div v-if="!form.documento" class="upload-placeholder">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="currentColor"
                class="bi bi-cloud-arrow-up-fill" viewBox="0 0 16 16">
                <path
                  d="M8 2a5.53 5.53 0 0 0-3.594 1.342c-.766.66-1.321 1.52-1.464 2.383C1.266 6.095 0 7.555 0 9.318 0 11.366 1.708 13 3.781 13h8.906C14.502 13 16 11.57 16 9.773c0-1.636-1.242-2.969-2.834-3.194C12.923 3.999 10.69 2 8 2zm2.354 5.146a.5.5 0 0 1-.708.708L8.5 6.707V10.5a.5.5 0 0 1-1 0V6.707L6.354 7.854a.5.5 0 1 1-.708-.708l2-2a.5.5 0 0 1 .708 0l2 2z" />
              </svg>
            </div>
            <div v-else class="file-name">{{ form.documento.name }}</div>
          </label>
          <input id="file-upload" type="file" @change="handleFileUpload" hidden ref="fileInputRef" />
          <button type="button" class="btn btn-upload mt-3" @click="triggerFileUpload">
            Anexar
          </button>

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
import { useCadastroStore } from '@/stores/cadastro'

export default {
  data() {
    return {
      form: {
        razaoSocial: '', nomeFantasia: '', cnpj: '', logradouro: '', numero: '',
        bairro: '', cidade: '', uf: '', cep: '', telefoneEmpresa: '', emailEmpresa: '',
        nomeRepresentante: '', cpfRepresentante: '', telefoneRepresentante: '',
        emailRepresentante: '', documento: null,
      },
      initialFormState: null,
      estados: [],
      cidades: [],
      ufDropdownOpen: false,
      cidadeDropdownOpen: false,
      ufSearchQuery: '',
      cidadeSearchQuery: '',
    }
  },
  computed: {
    isSubmitting() { return this.cadastroStore.isSubmitting },
    submissionError() { return this.cadastroStore.submissionError },

    filteredEstados() {
      if (!this.ufSearchQuery) {
        return this.estados;
      }
      const searchQuery = this.ufSearchQuery.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return this.estados.filter(estado => {
        const normalizedEstado = estado.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const normalizedSigla = estado.sigla.toLowerCase();
        return normalizedEstado.includes(searchQuery) || normalizedSigla.includes(searchQuery);
      });
    },
    filteredCidades() {
      if (!this.cidadeSearchQuery) {
        return this.cidades;
      }
      const searchQuery = this.cidadeSearchQuery.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return this.cidades.filter(cidade => {
        const normalizedCidade = cidade.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        return normalizedCidade.includes(searchQuery);
      });
    },
  },
  methods: {
    toggleUfDropdown() {
      this.ufDropdownOpen = !this.ufDropdownOpen;
      this.cidadeDropdownOpen = false;
      if (this.ufDropdownOpen) {
        this.$nextTick(() => {
          this.$refs.ufSearchInput.focus();
        });
      }
    },
    toggleCidadeDropdown() {
      if (!this.form.uf) return;
      this.cidadeDropdownOpen = !this.cidadeDropdownOpen;
      this.ufDropdownOpen = false;
      if (this.cidadeDropdownOpen) {
        this.$nextTick(() => {
          this.$refs.cidadeSearchInput.focus();
        });
      }
    },
    selectUf(estado) {
      this.form.uf = estado.sigla;
      this.ufDropdownOpen = false;
      this.ufSearchQuery = '';
      this.carregarCidades();
    },
    selectCidade(cidade) {
      this.form.cidade = cidade.nome;
      this.cidadeDropdownOpen = false;
      this.cidadeSearchQuery = '';
    },
    closeDropdowns() {
      this.ufDropdownOpen = false;
      this.cidadeDropdownOpen = false;
    },
    async carregarEstados() {
      try {
        const response = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome');
        this.estados = await response.json();
      } catch (error) {
        console.error('Erro ao buscar estados:', error);
      }
    },
    async carregarCidades() {
      this.form.cidade = '';
      this.cidades = [];
      this.cidadeSearchQuery = '';
      if (!this.form.uf) return;
      try {
        const response = await fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${this.form.uf}/municipios`);
        this.cidades = await response.json();
      } catch (error) {
        console.error('Erro ao buscar cidades:', error);
      }
    },
    triggerFileUpload() { this.$refs.fileInputRef.click() },
    handleFileUpload(event) {
      const file = event.target.files[0];
      if (file) { this.form.documento = file; }
    },
    onReset() {
      Object.assign(this.form, this.initialFormState);
      this.cidades = [];
      this.ufSearchQuery = '';
      this.cidadeSearchQuery = '';
      if (this.$refs.fileInputRef) { this.$refs.fileInputRef.value = '' }
    },
    async onSubmit() {
      try {
        const responseData = await this.cadastroStore.cadastrarEmpresa(this.form);
        alert('Cadastro finalizado com sucesso!');
        this.onReset();
        console.log('Empresa cadastrada:', responseData);
      } catch (error) {
        console.error('Falha no envio do formulário a partir do componente. ' + error);
      }
    },
    handleClickOutside(event) {
      const isOutsideUf = this.$refs.ufSelect && !this.$refs.ufSelect.contains(event.target);
      const isOutsideCidade = this.$refs.cidadeSelect && !this.$refs.cidadeSelect.contains(event.target);
      if (isOutsideUf && isOutsideCidade) {
        this.closeDropdowns();
      }
    },
  },
  created() {
    this.cadastroStore = useCadastroStore();
    this.initialFormState = JSON.parse(JSON.stringify(this.form));
    this.carregarEstados();
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside);
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside);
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
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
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
  transition: opacity 0.2s ease, transform 0.2s ease;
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
  transition: border-color 0.3s, background-color 0.3s;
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
</style>
