<template>
  <div class="container">
    <header>
      <nav
        class="navbar fixed-top navbar-dark navbar-expand-lg p-4"
        style="background-color: #1e293b; font-size: 20px"
      >
        <div class="container-fluid">
          <a class="navbar-brand p-2" href="#">
            <img src="/public/img/climbe-logo.png" alt="Climbe Logo" height="60px"
          /></a>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNavDropdown">
            <ul class="navbar-nav">
              <li class="nav-item">
                <router-link class="nav-link active" aria-current="page" :to="{ name: 'home' }"
                  >Home</router-link
                >
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: '' }">Contratos</router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: '' }">Calendário</router-link>
              </li>
              <li class="nav-item dropdown">
                <a
                  class="nav-link dropdown-toggle"
                  href="#"
                  id="navbarDropdownMenuLink"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Cadastros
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
          </div>
        </div>
      </nav>
    </header>
  </div>
</template>

<script>
export default {}
</script>

<style></style>
