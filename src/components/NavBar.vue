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

          <div class="collapse navbar-collapse justify-content-between" id="navbarNavContent">

            <ul class="navbar-nav main-navigation mx-auto">
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'main' }">
                  <i class="bi bi-border-style"></i>
                  <span>Dashboard</span>
                </router-link>
              </li>

              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'contratos' }">
                  <i class="bi bi-file-earmark-text"></i>
                  <span>Contratos</span>
                </router-link>
              </li>

              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'calendario' }">
                  <i class="bi bi-calendar-week"></i>
                  <span>Calendário</span>
                </router-link>
              </li>

              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'propostas' }">
                  <i class="bi bi-file-earmark-plus"></i>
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
                  <i class="bi bi-person-plus"></i>
                  <span>Cadastro</span>
                </a>
                <ul class="dropdown-menu dropdown-menu-dark">
                  <li><a class="dropdown-item" href="/cadastroEmpresa">Cadastrar Empresa</a></li>
                  <li><a class="dropdown-item" href="/cadastroUsuario">Cadastrar Usuário</a></li>
                  <li><a class="dropdown-item" href="#">Cadastrar Representante</a></li>
                </ul>
              </li>
            </ul>

            <ul class="navbar-nav right-icons ms-auto">
              <li class="nav-item">
                <a class="nav-link icon-link" href="#" aria-label="Notificações">
                  <i class="bi bi-bell"></i>
                  <span class="link-text d-lg-none">Notificações</span>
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
                  <span class="link-text d-lg-none">Perfil</span>
                </a>
                <ul class="dropdown-menu dropdown-menu-dark dropdown-menu-end">
                  <li><a class="dropdown-item" href="#">Meu Perfil</a></li>
                  <li><a class="dropdown-item" href="#">Configurações</a></li>
                  <li><hr class="dropdown-divider" /></li>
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

.navbar {
  background: linear-gradient(180deg, #182842 0%, #15243b 100%);
  font-family: 'Poppins', sans-serif;
  padding: 1rem 2rem;
  border-bottom: 1px solid #2c3e50;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.navbar-toggler {
  border-color: rgba(255, 255, 255, 0.4);
}

.navbar-toggler-icon {
  background-image: url("data:image/svg+xml;charset=utf8,%3Csvg viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath stroke='rgba(255,255,255,0.95)' stroke-width='2' stroke-linecap='round' stroke-miterlimit='10' d='M4 7h22M4 15h22M4 23h22'/%3E%3C/svg%3E");
}

.main-navigation {
  display: flex;
  gap: 1rem;
  text-align: center;
}

.nav-link {
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.8rem 1.4rem;
  border-radius: 12px;
  position: relative;
  transition: all 0.4s var(--smooth-easing);
  font-size: 15px;
}

.nav-link i {
  font-size: 1.2rem;
}

.nav-link:not(.active):hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.nav-link.active {
  background-color: #7ac1bd;
  color: #000 !important;
  font-weight: 600;
}

.right-icons {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.icon-link {
  color: #ffffff;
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
  background-color: #2c3e50;
  transform: scale(1.1);
}

.link-text {
  display: none;
  color: #ffffff;
  font-size: 15px;
  margin-left: 0.5rem;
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
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  color: #ffffff;
  transition: background-color 0.3s ease;
}

.profile-link:hover {
  background-color: #2c3e50;
}

.profile-circle {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 2px solid #7ac1bd;
}

.dropdown-menu {
  background-color: #21334e;
  border: 1px solid #3c4f6b;
  border-radius: 12px;
  padding: 0.5rem;
}

.dropdown-item {
  color: #bdc3c7;
  border-radius: 8px;
  transition: all 0.3s var(--smooth-easing);
}

.dropdown-item:hover {
  background-color: #7ac1bd;
  color: #ffffff;
  transform: translateX(5px);
}

@media (max-width: 991px) {
  .main-navigation {
    flex-direction: column;
    align-items: start;
  }

  .right-icons {
    flex-direction: column;
    align-items: start;
    width: 100%;
    margin-top: 1rem;
  }

  .icon-link,
  .profile-link {
    width: 100%;
    justify-content: flex-start;
    padding: 0.8rem 1.4rem;
    border-radius: 12px;
  }

  .link-text {
    display: inline;
  }

 .profile-circle {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    border: 2px solid #7ac1bd;
    margin-right: 0;
  }

}
</style>
