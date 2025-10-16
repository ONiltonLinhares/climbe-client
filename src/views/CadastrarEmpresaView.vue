<template>
  <div class="main-container text-white">
    <nav-bar></nav-bar>
    <!-- CONTEÚDO -->
    <div class="container-fluid py-5 mt-5">
      <div class="row justify-content-center">
        <div class="col-11 col-lg-10">
          <h2 class="text-white mb-4 fw-semibold text-center">Cadastro de empresa</h2>

          <div class="row g-4">
            <!-- FORMULÁRIO PRINCIPAL -->
            <div class="col-lg-7">
              <form @submit.prevent="finalizarCadastro" class="form-card p-4">
                <!-- Dados da Empresa -->
                <div class="mb-4">
                  <h5 class="text-white mb-3">Dados da Empresa</h5>

                  <div class="mb-3">
                    <label class="form-label">Razão Social</label>
                    <input
                      v-model="empresa.razaoSocial"
                      type="text"
                      class="form-control"
                      required
                    />
                  </div>

                  <div class="mb-3">
                    <label class="form-label">Nome Fantasia</label>
                    <input
                      v-model="empresa.nomeFantasia"
                      type="text"
                      class="form-control"
                      required
                    />
                  </div>

                  <div class="mb-3">
                    <label class="form-label">CNPJ</label>
                    <input v-model="empresa.cnpj" type="text" class="form-control" required />
                  </div>

                  <div class="mb-3">
                    <label class="form-label">Endereço Completo</label>
                    <input v-model="empresa.endereco" type="text" class="form-control" />
                  </div>

                  <div class="mb-3">
                    <label class="form-label">Telefone</label>
                    <input v-model="empresa.telefone" type="tel" class="form-control" />
                  </div>

                  <div class="mb-3">
                    <label class="form-label">E-mail</label>
                    <input v-model="empresa.email" type="email" class="form-control" />
                  </div>
                </div>

                <!-- Representante Legal -->
                <div>
                  <h5 class="text-white mb-3">Informações do Representante Legal</h5>

                  <div class="mb-3">
                    <label class="form-label">Nome</label>
                    <input v-model="empresa.representante.nome" type="text" class="form-control" />
                  </div>

                  <div class="mb-3">
                    <label class="form-label">CPF</label>
                    <input v-model="empresa.representante.cpf" type="text" class="form-control" />
                  </div>

                  <div class="mb-3">
                    <label class="form-label">Telefone</label>
                    <input
                      v-model="empresa.representante.telefone"
                      type="tel"
                      class="form-control"
                    />
                  </div>

                  <div class="mb-3">
                    <label class="form-label">E-mail</label>
                    <input
                      v-model="empresa.representante.email"
                      type="email"
                      class="form-control"
                    />
                  </div>
                </div>

                <div class="d-flex justify-content-between mt-4">
                  <button
                    type="button"
                    class="btn btn-outline-light px-4"
                    @click="limparFormulario"
                  >
                    Cancelar
                  </button>
                  <button type="submit" class="btn btn-success px-4">Finalizar cadastro</button>
                </div>
              </form>
            </div>

            <!-- DOCUMENTAÇÃO -->
            <div class="col-lg-5">
              <div
                class="form-card p-4 text-center d-flex flex-column align-items-center justify-content-center"
              >
                <h5 class="text-white mb-3">Documentação (Obrigatório)</h5>

                <div
                  class="upload-area"
                  @click="abrirInputArquivo"
                  @dragover.prevent
                  @drop.prevent="handleFileDrop"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="60"
                    height="60"
                    fill="#7ac1bd"
                    class="mb-3"
                    viewBox="0 0 16 16"
                  >
                    <path d="M.5 9.9V13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1V9.9H14V13H2V9.9z" />
                    <path
                      d="M7.646 1.146a.5.5 0 0 1 .708 0l3.182 3.182a.5.5 0 0 1-.708.708L8.5 2.707V10.5a.5.5 0 0 1-1 0V2.707L5.354 5.036a.5.5 0 1 1-.708-.708z"
                    />
                  </svg>
                  <p class="text-white-50 mb-3">
                    {{ nomeArquivo || 'Arraste ou clique para anexar' }}
                  </p>
                  <input ref="inputArquivo" type="file" class="d-none" @change="handleFileChange" />
                  <button type="button" class="btn btn-info" @click="abrirInputArquivo">
                    Anexar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'

export default {
  name: 'CadastrarEmpresaView',
  components: {
    NavBar,
  },

  data() {
    return {
      empresa: {
        razaoSocial: '',
        nomeFantasia: '',
        cnpj: '',
        endereco: '',
        telefone: '',
        email: '',
        representante: {
          nome: '',
          cpf: '',
          telefone: '',
          email: '',
        },
      },
      arquivo: null,
      nomeArquivo: '',
    }
  },

  methods: {
    abrirInputArquivo() {
      this.$refs.inputArquivo.click()
    },

    handleFileChange(event) {
      const file = event.target.files[0]
      if (file) {
        this.arquivo = file
        this.nomeArquivo = file.name
      }
    },

    handleFileDrop(event) {
      const file = event.dataTransfer.files[0]
      if (file) {
        this.arquivo = file
        this.nomeArquivo = file.name
      }
    },

    limparFormulario() {
      this.empresa = {
        razaoSocial: '',
        nomeFantasia: '',
        cnpj: '',
        endereco: '',
        telefone: '',
        email: '',
        representante: { nome: '', cpf: '', telefone: '', email: '' },
      }
      this.arquivo = null
      this.nomeArquivo = ''
    },

    finalizarCadastro() {
      console.log('Dados enviados:', {
        ...this.empresa,
        arquivo: this.nomeArquivo || 'Nenhum arquivo anexado',
      })
      alert(`Empresa "${this.empresa.razaoSocial}" cadastrada!`)
      this.limparFormulario()
    },
  },
}
</script>

<style scoped>
.main-container {
  min-height: 100vh;
  width: 100%;
  background: linear-gradient(
    -150deg,
    #101729 0%,
    #15243b 30%,
    #173548 70%,
    #1a4458 85%,
    #26a199 100%
  );
}

.form-card {
  background-color: #1c2b3b;
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
}

.form-label {
  color: #9fb3c8;
  font-weight: 500;
}

.form-control {
  background-color: #2c3e50;
  border: 1px solid #4f5a69;
  color: #fff;
  border-radius: 10px;
  padding: 10px 14px;
}

.upload-area {
  border: 2px dashed #7ac1bd;
  border-radius: 16px;
  background-color: rgba(255, 255, 255, 0.05);
  padding: 40px;
  width: 100%;
  cursor: pointer;
  transition: all 0.3s ease;
}

.upload-area:hover {
  background-color: rgba(122, 193, 189, 0.05);
  transform: scale(1.02);
}

.btn-success {
  background-color: #7ac1bd;
  border: none;
}

.btn-success:hover {
  background-color: #66b1a8;
}

.btn-info {
  background-color: #7ac1bd;
  border: none;
}

.btn-info:hover {
  background-color: #66b1a8;
}
</style>
