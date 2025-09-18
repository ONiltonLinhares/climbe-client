<template>
  <div class="container-fluid">
    <header>
      <nav class="navbar fixed-top navbar-dark navbar-expand-lg">
        <div class="container-fluid">
          <a class="navbar-brand p-2" href="#" aria-label="Página Inicial da Climber">
            <img src="/public/img/climbe-logo.png" alt="Climbe Logo" height="60px" />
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
                    class="bi bi-border-style"
                    viewBox="0 0 18 19"
                  >
                    <path
                      d="M1 3.5a.5.5 0 0 1 .5-.5h13a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5zm0 4a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5zm0 4a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5zm8 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5zm-4 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5zm8 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5zm-4-4a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5z"
                    />
                  </svg>
                  <span>Dashboard</span>
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'contratos' }">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="currentColor"
                    class="bi bi-file-earmark-text"
                    viewBox="0 0 18 19"
                  >
                    <path
                      d="M5.5 7a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zM5 9.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5"
                    />
                    <path
                      d="M9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.5zm0 1v2A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z"
                    />
                  </svg>
                  <span>Contratos</span>
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'calendario' }">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="currentColor"
                    class="bi bi-calendar-week"
                    viewBox="0 0 18 19"
                  >
                    <path
                      d="M11 6.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5zm-3 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5zm-5 3a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5zm3 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5z"
                    />
                    <path
                      d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4z"
                    />
                  </svg>
                  <span>Calendário</span>
                </router-link>
              </li>
              <li class="nav-item dropdown">
                <a
                  class="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="currentColor"
                    class="bi bi-person-plus"
                    viewBox="0 0 18 19"
                  >
                    <path
                      d="M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H1s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C9.516 10.68 8.289 10 6 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"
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
                  <li><a class="dropdown-item" href="#">Cadastrar Empresa</a></li>
                  <li><a class="dropdown-item" href="#">Cadastrar Sócio</a></li>
                  <li><a class="dropdown-item" href="#">Cadastrar Representante</a></li>
                </ul>
              </li>
            </ul>

            <ul class="navbar-nav right-icons">
              <li class="nav-item">
                <a class="nav-link icon-link" href="#" aria-label="Notificações">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    fill="currentColor"
                    class="bi bi-bell"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2zM8 1.918l-.797.161A4.002 4.002 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4.002 4.002 0 0 0-3.203-3.92L8 1.917zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5.002 5.002 0 0 1 13 6c0 .88.32 4.2 1.22 6z"
                    />
                  </svg>
                  <span class="notification-dot"></span>
                </a>
              </li>
              <li class="nav-item dropdown">
                <a
                  class="nav-link icon-link"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  aria-label="Configurações e Menu do Perfil"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    fill="currentColor"
                    class="bi bi-gear"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492zM5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0z"
                    />
                    <path
                      d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c-1.79-.527-1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52l-.094-.319zM8 10.93a2.929 2.929 0 1 1 0-5.858 2.929 2.929 0 0 1 0 5.858z"
                    />
                  </svg>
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
              <li class="nav-item">
                <a class="nav-link profile-link" href="#" aria-label="Ver Perfil">
                  <div class="profile-circle"></div>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  </div>
</template>

<script>
export default {}
</script>

<style scoped>
/* ==========================================================================
   1. ANIMAÇÕES E KEYFRAMES
   ========================================================================== */

@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');

:root {
  --smooth-easing: cubic-bezier(0.25, 0.1, 0.25, 1);
}

@keyframes pulse-glow {
  0%,
  100% {
    box-shadow: 0 0 15px rgba(122, 193, 189, 0.3);
  }

  50% {
    box-shadow: 0 0 30px rgba(122, 193, 189, 0.6);
  }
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

/* ==========================================================================
   2. ESTILO BASE DA NAVBAR
   ========================================================================== */
.navbar {
  background: linear-gradient(180deg, #182842 0%, #15243b 100%);
  font-family: 'Poppins', sans-serif;
  font-size: 16px;
  padding: 1rem 2rem;
  border-bottom: 1px solid #2c3e50;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

/* ==========================================================================
   3. NAVEGAÇÃO PRINCIPAL (ESQUERDA)
   ========================================================================== */
.main-navigation {
  margin-right: auto;
  margin-left: 2rem;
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
  color: #ffffff;
  font-weight: 600;
  animation: pulse-glow 3s infinite ease-in-out;
}

/* ==========================================================================
   4. ÍCONES DA DIREITA
   ========================================================================== */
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
  animation: notification-pulse 2.5s infinite;
}

/* ==========================================================================
   5. CÍRCULO DE PERFIL E DROPDOWN
   ========================================================================== */
.profile-link {
  padding: 0;
}

.profile-link:hover {
  background-color: transparent;
  transform: none;
}

.profile-circle {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 2px solid #4f5a69;
  cursor: pointer;
  transition: all 0.4s var(--smooth-easing);
}

.profile-link:hover .profile-circle {
  border-color: #7ac1bd;
  transform: scale(1.1) rotate(15deg);
  box-shadow: 0 0 15px rgba(122, 193, 189, 0.4);
}

.dropdown-menu {
  background-color: #21334e;
  border: 1px solid #3c4f6b;
  border-radius: 12px;
  padding: 0.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);

  /* Lógica de animação movida para a seção de hover abaixo */
  /* Remove a margem que estava causando o problema do "gap" */
  margin-top: 0;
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

/* ==========================================================================
   6. DROPDOWN ON HOVER (LÓGICA CORRIGIDA E SUAVIZADA)
   ========================================================================== */
@media (min-width: 992px) {
  /* Prepara o menu para a animação: começa invisível e fora de posição */
  .dropdown-menu {
    display: block;
    /* Garante que o elemento exista para a animação */
    opacity: 0;
    visibility: hidden;
    transform: translateY(10px);
    pointer-events: none;
    /* Não permite interação quando escondido */
    transition: all 0.3s ease-out;
  }

  /* A MÁGICA: Quando o mouse passa sobre o PAI (.dropdown), o menu filho aparece */
  .dropdown:hover > .dropdown-menu {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: translateY(0);
    /* Move para a posição final */
  }
}
</style>
