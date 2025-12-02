<template>
  <div class="container-fluid">
    <header>
      <nav class="navbar fixed-top navbar-expand-lg">
        <div class="container-fluid">
          <a class="navbar-brand p-2" href="#" aria-label="Página Inicial da Climber">
            <img src="/public/img/climbe-logo.png" alt="Climbe Logo" height="45px" />
          </a>

          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavContent"
            aria-controls="navbarNavContent"
            aria-expanded="false"
            aria-label="Alternar navegação"
          >
            <span class="navbar-toggler-icon"></span>
          </button>

          <div class="collapse navbar-collapse" id="navbarNavContent">
            <ul class="navbar-nav main-navigation">
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'main' }">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="20"
                    fill="currentColor"
                    class="bi bi-grid-1x2-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M0 1a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm9 0a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1z"
                    />
                  </svg>
                  <span>Dashboard</span>
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'kanban' }">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="currentColor"
                    class="bi bi-kanban-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M2.5 2A1.5 1.5 0 0 0 1 3.5v9A1.5 1.5 0 0 0 2.5 14h2A1.5 1.5 0 0 0 6 12.5v-9A1.5 1.5 0 0 0 4.5 2zm6 0A1.5 1.5 0 0 0 7 3.5v5A1.5 1.5 0 0 0 8.5 10h2A1.5 1.5 0 0 0 12 8.5v-5A1.5 1.5 0 0 0 10.5 2zm-4 1a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-8a.5.5 0 0 1 .5-.5zm6 0a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5z"
                    />
                  </svg>

                  <span>Kanban</span>
                </router-link>
              </li>

              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'contratos' }">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="currentColor"
                    class="bi bi-file-text-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M12 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2M5 4h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1m-.5 2.5A.5.5 0 0 1 5 6h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5M5 8h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1m0 2h3a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1"
                    />
                  </svg>
                  <span>Contratos</span>
                </router-link>
              </li>

              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'reuniao' }">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="currentColor"
                    class="bi bi-people-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5.784 6A2.24 2.24 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.3 6.3 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5"
                    />
                  </svg>
                  <span>Reuniões</span>
                </router-link>
              </li>

              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'propostas' }">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="currentColor"
                    class="bi bi-file-earmark-arrow-up-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M9.293 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.707A1 1 0 0 0 13.707 4L10 .293A1 1 0 0 0 9.293 0M9.5 3.5v-2l3 3h-2a1 1 0 0 1-1-1M6.354 9.854a.5.5 0 0 1-.708-.708l2-2a.5.5 0 0 1 .708 0l2 2a.5.5 0 0 1-.708.708L8.5 8.207v3.293a.5.5 0 0 1-1 0V8.207z"
                    />
                  </svg>
                  <span>Propostas</span>
                </router-link>
              </li>
              <li class="nav-item dropdown">
                <a
                  class="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  :class="{ active: isCadastroActive }"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="currentColor"
                    class="bi bi-person-fill-add"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M1 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6"
                    />
                    <path
                      fill-rule="evenodd"
                      d="M13.5 5a.5.5 0 0 1 .5.5V7h1.5a.5.5 0 0 1 0 1H14v1.5a.5.5 0 0 1-1 0V8h-1.5a.5.5 0 0 1 0-1H13V5.5a.5.5 0 0 1 .5-.5"
                    />
                  </svg>
                  <span>Cadastro</span>
                </a>
                <ul
                  class="dropdown-menu dropdown-menu-dark"
                  aria-labelledby="navbarDropdownMenuLink"
                >
                  <li><a class="dropdown-item" href="/cadastroEmpresa">Cadastrar Empresa</a></li>
                  <li><a class="dropdown-item" href="/cadastroUsuario">Cadastrar Sócio</a></li>
                  <li><a class="dropdown-item" href="#">Cadastrar Representante</a></li>
                </ul>
              </li>
            </ul>

            <ul class="navbar-nav right-icons">
              <li class="nav-item dropdown">
                <a
                  class="nav-link icon-link dropdown-toggle"
                  href="#"
                  id="notificationDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  aria-label="Notificações"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    fill="currentColor"
                    class="bi bi-bell-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2m.995-14.901a1 1 0 1 0-1.99 0A5 5 0 0 0 3 6c0 1.098-.5 6-2 7h14c-1.5-1-2-5.902-2-7 0-2.42-1.72-4.44-4.005-4.901"
                    />
                  </svg>
                  <span class="notification-dot"></span>
                </a>

                <ul
                  class="dropdown-menu dropdown-menu-dark dropdown-menu-end"
                  aria-labelledby="notificationDropdown"
                  style="min-width: 320px; max-height: 400px; overflow-y: auto"
                >
                  <li>
                    <h6 class="dropdown-header">Notificações</h6>
                  </li>

                  <li>
                    <a class="dropdown-item" href="#">
                      <div class="notification-item">
                        <div class="d-flex justify-content-between">
                          <span class="fw-bold">Reunião Agendada</span>
                          <small>10m atrás</small>
                        </div>
                        <p class="mb-0 small text-muted">
                          Sua reunião com "Empresa X" foi confirmada.
                        </p>

                        <div class="notification-actions mt-2 text-end">
                          <button
                            class="btn btn-sm btn-outline-danger btn-icon-action"
                            @click.stop.prevent="deleteNotification(1)"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              fill="currentColor"
                              class="bi bi-trash3"
                              viewBox="0 0 16 16"
                            >
                              <path
                                d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zM4.118 4l-.793 9.913a1 1 0 0 0 .995.953h6.36a1 1 0 0 0 .995-.953l-.793-9.913zM8.5 7v4a.5.5 0 0 1-1 0V7a.5.5 0 0 1 1 0"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </a>
                  </li>

                  <li>
                    <a class="dropdown-item" href="#">
                      <div class="notification-item notification-read">
                        <div class="d-flex justify-content-between">
                          <span class="fw-bold">Contrato Enviado</span>
                          <small>1h atrás</small>
                        </div>
                        <p class="mb-0 small text-muted">
                          O contrato #2025 foi enviado para assinatura.
                        </p>

                        <div class="notification-actions mt-2 text-end">
                          <button
                            class="btn btn-sm btn-outline-danger btn-icon-action"
                            @click.stop.prevent="deleteNotification(2)"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              fill="currentColor"
                              class="bi bi-trash3"
                              viewBox="0 0 16 16"
                            >
                              <path
                                d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zM4.118 4l-.793 9.913a1 1 0 0 0 .995.953h6.36a1 1 0 0 0 .995-.953l-.793-9.913zM8.5 7v4a.5.5 0 0 1-1 0V7a.5.5 0 0 1 1 0"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </a>
                  </li>

                  <li>
                    <hr class="dropdown-divider" />
                  </li>
                  <li>
                    <a
                      class="dropdown-item text-center clear-all-link"
                      href="#"
                      @click.prevent="clearAllNotifications"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        class="bi bi-trash3 me-1"
                        viewBox="0 0 16 16"
                      >
                        <path
                          d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zM4.118 4l-.793 9.913a1 1 0 0 0 .995.953h6.36a1 1 0 0 0 .995-.953l-.793-9.913zM8.5 7v4a.5.5 0 0 1-1 0V7a.5.5 0 0 1 1 0"
                        />
                      </svg>
                      Limpar todas as notificações
                    </a>
                  </li>
                </ul>
              </li>

              <li class="nav-item dropdown">
                <a
                  class="nav-link profile-link profile-dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  aria-label="Ver Perfil"
                >
                  <div class="profile-circle"></div>
                  <span class="dropdown-toggle-icon"></span>
                </a>
                <ul class="dropdown-menu dropdown-menu-dark dropdown-menu-end">
                  <li><a class="dropdown-item" href="#">Meu Perfil</a></li>
                  <li><a class="dropdown-item" href="#">Configurações</a></li>
                  <li>
                    <hr class="dropdown-divider" />
                  </li>
                  <li><a class="dropdown-item" href="#">Sair</a></li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  </div>
</template>

<script>
export default {
  computed: {
    isCadastroActive() {
      return this.$route.path.startsWith('/cadastro')
    },
  },
  methods: {
    deleteNotification(notificationId) {
      console.log('Excluir notificação:', notificationId)
    },
    clearAllNotifications() {
      console.log('Limpar todas as notificações')
    },
  },
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');

:root {
  --smooth-easing: cubic-bezier(0.25, 0.1, 0.25, 1);
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(15px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes notification-pulse {
  0%,
  100% {
    transform: scale(1);
    box-shadow: 0 0 5px rgba(122, 193, 189, 0.5);
  }

  50% {
    transform: scale(1.1);
    box-shadow: 0 0 10px rgba(122, 193, 189, 1);
  }
}

@keyframes spin-gear {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(180deg);
  }
}

.navbar {
  background: linear-gradient(180deg, #182842 0%, #15243b 100%);
  font-family: 'Poppins', sans-serif;
  font-size: 16px;
  padding: 1rem 2rem;
  border-bottom: 1px solid #2c3e50;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.main-navigation {
  margin-right: auto;
  margin-left: auto;
  display: flex;
  gap: 1rem;
}

.nav-link {
  color: #bdc3c7;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.8rem 1.6rem;
  border-radius: 12px;
  position: relative;
  overflow: hidden;
  transition: all 0.5s var(--smooth-easing);
}

.nav-link:not(.active):hover {
  transform: translateY(-3px);
  color: #ffffff;
}

.nav-link::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.15));
  opacity: 0;
  border-radius: 12px;
  transition: opacity 0.5s ease;
  z-index: -1;
}

.nav-link:not(.active):hover::before {
  opacity: 1;
}

.nav-link.active {
  background-color: #7ac1bd;
  color: #000;
  font-weight: 600;
}

.right-icons {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.icon-link {
  color: #bdc3c7;
  position: relative;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.4s var(--smooth-easing);
}

.icon-link:hover {
  color: #ffffff;
  background-color: #2c3e50;
  transform: scale(1.1);
}

.icon-link:hover .bi-gear {
  animation: spin-gear 0.7s var(--smooth-easing);
}

.notification-dot {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 10px;
  height: 10px;
  background-color: #7ac1bd;
  border-radius: 50%;
  border: 2px solid #15243b;
}

.profile-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.5rem 0.25rem 0.75rem;
  border-radius: 12px;
  transition: background-color 0.3s ease;
}

.profile-link:hover {
  background-color: #2c3e50;
  transform: none;
}

.profile-link:hover .profile-circle,
.profile-circle {
  border-color: #4f5a69;
  transform: none;
  box-shadow: none;
  transition: border-color 0.4s var(--smooth-easing);
}

.profile-link:hover .profile-circle {
  border-color: #7ac1bd;
}

.profile-circle {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 2px solid #4f5a69;
  cursor: pointer;
  transition: all 0.4s var(--smooth-easing);
}

.profile-link .dropdown-toggle-icon {
  display: inline-block;
  width: 0;
  height: 0;
  margin-left: 0.255em;
  vertical-align: 0.255em;
  content: '';
  border-top: 0.3em solid;
  border-right: 0.3em solid transparent;
  border-bottom: 0;
  border-left: 0.3em solid transparent;
  color: #bdc3c7;
  transition: transform 0.2s ease-in-out;
}

.profile-link[aria-expanded='true'] .dropdown-toggle-icon {
  transform: rotate(180deg);
}

.dropdown-menu {
  background-color: #21334e;
  border: 1px solid #3c4f6b;
  border-radius: 12px;
  padding: 0.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  margin-top: 0;
  min-width: 180px;
}

.dropdown-item {
  color: #bdc3c7;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  transition: all 0.3s var(--smooth-easing);
  width: auto;
  white-space: normal;
}

.dropdown-item:hover {
  background-color: #7ac1bd;
  color: #000;
  transform: translateX(5px);
}

.dropdown-item:hover .notification-item .text-muted {
  color: #212529 !important;
  opacity: 0.9;
}

.dropdown-item:hover small {
  color: #000 !important;
}

.dropdown-divider {
  border-color: #4f5a69;
}

.right-icons .dropdown-menu-end {
  right: 0 !important;
  left: auto !important;
  transform: translateX(0);
  min-width: 180px;
}

.notification-actions {
  opacity: 0;
  transition: opacity 0.3s ease;
}

.dropdown-item:hover .notification-actions {
  opacity: 1;
}

.notification-actions .btn-icon-action {
  width: 32px;
  height: 32px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border-width: 0;
}

.clear-all-link {
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  font-size: 0.9rem;
  font-weight: 500;
}

.clear-all-link:hover {
  color: #dc3545 !important;
  background-color: rgba(220, 53, 69, 0.1) !important;
  transform: translateX(0);
}

.notification-read {
  opacity: 1;
}

[aria-labelledby='notificationDropdown'] .dropdown-item {
  color: #eceff1;
}

[aria-labelledby='notificationDropdown'] .dropdown-item small {
  color: #b0bec5;
}

[aria-labelledby='notificationDropdown'] .dropdown-item .text-muted {
  color: #b0bec5 !important;
}

[aria-labelledby='notificationDropdown'] .notification-read .fw-bold,
[aria-labelledby='notificationDropdown'] .notification-read small,
[aria-labelledby='notificationDropdown'] .notification-read .text-muted {
  color: #90a4ae !important;
}

[aria-labelledby='notificationDropdown'].dropdown-menu .dropdown-item:hover {
  background-color: transparent;
  color: #ffffff;
  transform: translateX(5px);
}

[aria-labelledby='notificationDropdown'].dropdown-menu .dropdown-item:hover .text-muted {
  color: #eceff1 !important;
}

[aria-labelledby='notificationDropdown'].dropdown-menu .dropdown-item:hover small {
  color: #eceff1 !important;
}

[aria-labelledby='notificationDropdown'].dropdown-menu .dropdown-item:hover .btn-outline-danger {
  color: #ff8a8a;
  border-color: #ff8a8a;
  background-color: transparent;
}

[aria-labelledby='notificationDropdown'].dropdown-menu
  .dropdown-item:hover
  .btn-outline-danger:hover {
  color: #fff;
  background-color: #dc3545;
  border-color: #dc3545;
}

@media (min-width: 992px) {
  .dropdown-menu {
    display: block;
    opacity: 0;
    visibility: hidden;
    transform: translateY(10px);
    pointer-events: none;
    transition: all 0.3s ease-out;
  }

  .dropdown:hover > .dropdown-menu {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: translateY(0);
  }
}
</style>
