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
                  <i class="bi bi-border-style" style="font-size: 1.2rem;"></i>
                  <span>Dashboard</span>
                </router-link>
              </li>

              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'contratos' }">
                  <i class="bi bi-file-earmark-text" style="font-size: 1.2rem;"></i>
                  <span>Contratos</span>
                </router-link>
              </li>

              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'calendario' }">
                  <i class="bi bi-calendar-week" style="font-size: 1.2rem;"></i>
                  <span>Calendário</span>
                </router-link>
              </li>

              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'propostas' }">
                  <i class="bi bi-file-earmark-plus" style="font-size: 1.2rem;"></i>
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
                  <i class="bi bi-person-plus" style="font-size: 1.25rem;"></i>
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
              <li class="nav-item">
                <a class="nav-link icon-link" href="#" aria-label="Notificações">
                  <i class="bi bi-bell" style="font-size: 1.4rem;"></i>
                  <span class="notification-dot"></span>
                </a>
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
}

.dropdown-item:hover {
  background-color: #7ac1bd;
  color: #ffffff;
  transform: translateX(5px);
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
