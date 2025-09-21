import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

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
      meta: { requiresAuth: true },
    },
    {
      path: '/contratos',
      name: 'contratos',
      component: () => import('@/views/ContratosView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/calendario',
      name: 'calendario',
      component: () => import('@/views/CalendarioView.vue'),
      meta: { requiresAuth: true },
    },
  ],
  linkActiveClass: 'active',
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    // Se o usuário não estiver autenticado, redireciona para a página de login
    console.log('Acesso bloqueado. Redirecionando para /login')
    next({ name: 'login' })
  } else {
    // Se a rota não requer autenticação ou se o usuário já está logado, permite o acesso
    next()
  }
})

export default router
