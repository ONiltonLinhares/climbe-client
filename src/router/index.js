import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },
    {
      path: '/main',
      name: 'main',
      component: () => import('@/views/MainView.vue'),
       meta: { requiresAuth: false },
    },
    {
      path: '/contratos',
      name: 'contratos',
      component: () => import('@/views/ContratosView.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/calendario',
      name: 'calendario',
      component: () => import('@/views/CalendarioView.vue'),
       meta: { requiresAuth: false },
    },
    {
      path: '/propostas',
      name: 'propostas',
      component: () => import('@/views/PropostasView.vue'),
       meta: { requiresAuth: false },
    },
    {
      path: '/cadastroUsuario',
      name: 'cadastroUsuario',
      component: () => import('@/views/CadastroUsuarioView.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/cadastroEmpresa',
      name: 'cadastroEmpresa',
      component: () => import('@/views/CadastroEmpresaView.vue'),
      meta: {requiresAuth: false},
    },
  ],
  linkActiveClass: 'active',
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    console.log('Acesso bloqueado.')
    next({ name: 'home' })
  } else {
    next()
  }
})

export default router
