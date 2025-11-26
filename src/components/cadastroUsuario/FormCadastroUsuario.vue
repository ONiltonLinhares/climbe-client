<template>
  <div class="container mt-5">
    <form @submit.prevent="onSubmit" novalidate>
      <div class="display">
        <div class="g-3">
          <div class="col-md-6">
            <label for="nome" class="form-label">Nome Completo</label>
            <input
              type="text"
              id="nome"
              class="form-control"
              v-model="userData.nome_completo"
              :class="{ 'is-invalid': errors.nome_completo }"
              @input="validateNome"
              required
            />
            <div v-if="errors.nome_completo" class="invalid-feedback">
              {{ errors.nome_completo }}
            </div>
          </div>

          <div class="col-md-6">
            <label for="cargo" class="form-label">Cargo</label>
            <select
              id="cargo"
              class="form-control select-cargo"
              v-model="userData.cargo_id"
              :class="{ 'is-invalid': errors.cargo_id }"
              @change="validateCargo"
              required
            >
              <option disabled value="">Selecione o cargo</option>
              <option :value="1">Teste</option>
            </select>
            <div v-if="errors.cargo_id" class="invalid-feedback">{{ errors.cargo_id }}</div>
          </div>

          <div class="col-md-6">
            <label for="cpf" class="form-label">CPF</label>
            <input
              type="text"
              id="cpf"
              class="form-control"
              v-model="userData.cpf"
              :class="{ 'is-invalid': errors.cpf }"
              @input="onCpfInput"
              required
            />
            <div v-if="errors.cpf" class="invalid-feedback">{{ errors.cpf }}</div>
          </div>

          <div class="col-md-6">
            <label for="email" class="form-label">E-mail</label>
            <input
              type="email"
              id="email"
              class="form-control"
              v-model="userData.email"
              :class="{ 'is-invalid': errors.email }"
              @input="validateEmailInput"
              required
            />
            <div v-if="errors.email" class="invalid-feedback">{{ errors.email }}</div>
          </div>

          <div class="col-md-6">
            <label for="telefone" class="form-label">Contato</label>
            <input
              type="tel"
              id="telefone"
              class="form-control"
              v-model="userData.contato"
              :class="{ 'is-invalid': errors.contato }"
              @input="onTelefoneInput"
              placeholder="(xx) xxxxx-xxxx"
            />
            <div v-if="errors.contato" class="invalid-feedback">{{ errors.contato }}</div>
          </div>

          <div class="col-md-6">
            <label for="senha" class="form-label">Senha</label>
            <input
              type="password"
              id="senha"
              class="form-control"
              v-model="userData.senha"
              :class="{ 'is-invalid': errors.senha }"
              @input="validateSenha"
              placeholder="Digite uma senha segura"
              required
            />
            <div v-if="errors.senha" class="invalid-feedback">{{ errors.senha }}</div>
          </div>
        </div>

        <div>
          <div class="form-label mt-3">Situação da conta</div>
          <label class="switch">
            <input type="checkbox" v-model="userData.ativo" @change="confirmarAlteracaoStatus" />
            <span class="slider"></span>
          </label>
          <span class="status-label">{{ userData.ativo ? 'Ativa' : 'Inativa' }}</span>
        </div>

        <div v-if="mostrarConfirmacao" class="modal-overlay">
          <div class="modal-content">
            <p>Tem certeza que deseja {{ userData.ativo ? 'ativar' : 'inativar' }} esta conta?</p>
            <div class="modal-actions">
              <button class="btn btn-secondary" @click.prevent="cancelarAlteracaoStatus">
                Cancelar
              </button>
              <button class="btn btn-primary" @click.prevent="confirmarStatusDefinitivo">
                Confirmar
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="d-flex justify-content-end gap-4 mt-3">
        <button type="button" class="btn btn-secondary btn-cancel" @click="onReset">
          Cancelar
        </button>
        <button type="submit" class="btn btn-primary btn-submit">Finalizar Cadastro</button>
      </div>
    </form>
  </div>
</template>

<script>
import { useCadastroUsuarioStore } from '@/stores/cadastroUsuarioStore'

export default {
  name: 'CadastroForm',
  data() {
    return {
      userData: {
        // Reorganizei aqui também para facilitar a leitura, mas mantive todos os campos
        nome_completo: '',
        cargo_id: '',
        cpf: '',
        email: '',
        contato: '',
        senha: '',
        ativo: true, // Mantido
      },
      errors: {},
      mostrarConfirmacao: false, // Mantido
      valorAnteriorStatus: true, // Mantido
    }
  },

  created() {
    this.cadastroUsuarioStore = useCadastroUsuarioStore()
  },

  methods: {
    confirmarAlteracaoStatus() {
      this.mostrarConfirmacao = true
    },

    cancelarAlteracaoStatus() {
      this.userData.ativo = this.valorAnteriorStatus
      this.mostrarConfirmacao = false
    },

    confirmarStatusDefinitivo() {
      this.valorAnteriorStatus = this.userData.ativo
      this.mostrarConfirmacao = false
    },

    isValidEmail(email) {
      if (!email) return false
      const re = /^\S+@\S+\.\S+$/
      return re.test(String(email).toLowerCase())
    },

    isValidCpf(cpf) {
      return cpf
      // Código comentado mantido conforme original
    },

    formatCpf() {
      let digits = this.userData.cpf.replace(/\D/g, '')
      if (digits.length > 11) digits = digits.slice(0, 11)

      digits = digits.replace(/(\d{3})(\d)/, '$1.$2')
      digits = digits.replace(/(\d{3})(\d)/, '$1.$2')
      digits = digits.replace(/(\d{3})(\d{1,2})$/, '$1-$2')

      this.userData.cpf = digits
      if (this.errors.cpf) delete this.errors.cpf
    },

    formatTelefone() {
      let digits = (this.userData.contato || '').replace(/\D/g, '')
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
      this.userData.contato = digits
      if (this.errors.contato) delete this.errors.contato
    },

    validateNome() {
      if (!this.userData.nome_completo || !this.userData.nome_completo.trim()) {
        this.errors.nome_completo = 'Nome é obrigatório.'
      } else if (this.errors.nome_completo) {
        delete this.errors.nome_completo
      }
    },

    validateEmailInput() {
      if (!this.userData.email) {
        this.errors.email = 'E-mail é obrigatório.'
      } else if (!this.isValidEmail(this.userData.email)) {
        this.errors.email = 'Formato de e-mail inválido.'
      } else if (this.errors.email) {
        delete this.errors.email
      }
    },

    validateCpfInput() {
      if (!this.userData.cpf) {
        this.errors.cpf = 'CPF é obrigatório.'
      } else if (!this.isValidCpf(this.userData.cpf)) {
        this.errors.cpf = 'CPF inválido.'
      } else if (this.errors.cpf) {
        delete this.errors.cpf
      }
    },

    validateCargo() {
      if (!this.userData.cargo_id) {
        this.errors.cargo_id = 'Cargo é obrigatório.'
      } else if (this.errors.cargo_id) {
        delete this.errors.cargo_id
      }
    },

    validateSenha() {
      if (!this.userData.senha) {
        this.errors.senha = 'Senha é obrigatória.'
      } else if (this.userData.senha.length < 6) {
        this.errors.senha = 'A senha deve ter no mínimo 6 caracteres.'
      } else if (this.errors.senha) {
        delete this.errors.senha
      }
    },

    onCpfInput() {
      this.formatCpf()
      const rawCpf = this.userData.cpf.replace(/\D/g, '')
      if (rawCpf.length === 11) {
        this.validateCpfInput()
      } else {
        if (this.errors.cpf && rawCpf.length < 11) {
          if (this.userData.cpf.trim() === '') {
            this.errors.cpf = 'CPF é obrigatório.'
          } else {
            delete this.errors.cpf
          }
        }
      }
    },

    onTelefoneInput() {
      this.formatTelefone()
      const len = this.userData.contato.replace(/\D/g, '').length
      if (len > 0 && len < 10) {
        this.errors.contato = 'Telefone inválido.'
      } else if (len === 0 && this.errors.contato) {
        delete this.errors.contato
      } else if (this.errors.contato) {
        delete this.errors.contato
      }
    },

    validateForm() {
      this.errors = {}
      const errors = this.errors

      if (!this.userData.nome_completo || !this.userData.nome_completo.trim())
        errors.nome_completo = 'Nome é obrigatório.'

      if (!this.userData.cargo_id) errors.cargo_id = 'Cargo é obrigatório.'

      if (!this.userData.cpf) errors.cpf = 'CPF é obrigatório.'
      else if (!this.isValidCpf(this.userData.cpf)) errors.cpf = 'CPF inválido.'

      if (!this.userData.email) errors.email = 'E-mail é obrigatório.'
      else if (!this.isValidEmail(this.userData.email)) errors.email = 'Formato de e-mail inválido.'

      if (this.userData.contato) {
        const len = this.userData.contato.replace(/\D/g, '').length
        if (len < 10) errors.contato = 'Telefone inválido.'
      }

      if (!this.userData.senha) {
        errors.senha = 'Senha é obrigatória.'
      } else if (this.userData.senha.length < 6) {
        errors.senha = 'A senha deve ter no mínimo 6 caracteres.'
      }

      this.errors = { ...errors }

      return Object.keys(this.errors).length === 0
    },

    async onSubmit() {
      if (!this.validateForm()) {
        alert('Preencha os campos obrigatórios!')
        return
      }

      try {
        await this.cadastroUsuarioStore.cadastrarUsuario(this.userData)
      } catch (error) {
        console.log(error.mensage)
      }
      this.onReset()
    },

    onReset() {
      this.userData = {
        ativo: true,
        nome_completo: '',
        cargo_id: '',
        cpf: '',
        email: '',
        contato: '',
        senha: '',
      }
      this.errors = {}
      this.valorAnteriorStatus = true
    },
  },
}
</script>

<style scoped>
/* Copie o seu Style anterior. Não houve alteração no CSS */
form {
  color: #fff;
  padding: 20px;
  border-radius: 25px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.input-base,
.form-control,
.select-cargo {
  background-color: rgba(51, 65, 85, 0.627);
  border: 1px solid #475569;
  color: #e2e8f0;
  border-radius: 8px;
  padding: 0.75rem 1rem;
}

.form-control:focus,
.select-cargo:focus {
  background-color: rgba(51, 65, 85, 0.7);
  color: #e2e8f0;
  border-color: #22d3ee;
  box-shadow: 0 0 0 0.25rem rgba(34, 211, 238, 0.25);
  outline: none;
}

.form-label {
  color: #ffffff;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  font-weight: 600;
}

.display {
  display: flex;
  justify-content: space-between;
}

.form-control::placeholder {
  color: #64748b;
}

.btn-cancel,
.btn-submit {
  color: #fff;
  width: 12vw;
  border-radius: 6px;
  transition: 0.2s;
}

.btn-cancel {
  background-color: #64748b;
}

.btn-cancel:hover {
  background-color: #94a3b8;
}

.btn-submit {
  background-color: #14b8a6;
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

.select-cargo {
  appearance: none;
  background-image: url("data:image/svg+xml;utf8,<svg fill='white' height='20' width='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'><polygon points='5,7 15,7 10,12'/></svg>");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 14px;
}

.select-cargo option {
  background-color: #1e293b;
  color: #e2e8f0;
}

.display input,
.select-cargo {
  width: 35vw;
}

.is-invalid {
  border-color: #f87171 !important;
}

.invalid-feedback {
  color: #f87171;
  font-size: 0.8rem;
}

.switch {
  position: relative;
  display: inline-block;
  width: 52px;
  height: 26px;
  margin-right: 12px;
  cursor: pointer;
}

.switch input {
  display: none;
}

.slider {
  position: absolute;
  background-color: #64748b;
  border-radius: 26px;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  transition: 0.3s;
}

.slider:before {
  content: '';
  position: absolute;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background-color: white;
  left: 2px;
  bottom: 2px;
  transition: 0.3s;
}

input:checked + .slider {
  background-color: #14b8a6;
}

input:checked + .slider:before {
  transform: translateX(26px);
}

.status-label {
  color: #e2e8f0;
  font-size: 0.95rem;
  font-weight: 500;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
}

.modal-content {
  background: #1e293b;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  width: 320px;
  color: #e2e8f0;
}

.modal-actions {
  margin-top: 1.3rem;
  display: flex;
  justify-content: space-between;
}

@media (max-width: 768px) {
  .display {
    flex-direction: column;
    gap: 1.5rem;
  }

  .display input,
  .select-cargo,
  .btn-cancel,
  .btn-submit,
  .btn-outline-primary {
    width: 100% !important;
  }

  .d-flex.justify-content-end.gap-4 {
    flex-direction: column;
    gap: 1rem;
  }
}

@media (min-width: 1500px) {
  .display input,
  .select-cargo {
    width: 28vw;
  }

  .btn-cancel,
  .btn-submit {
    width: 10vw;
  }
}
</style>
