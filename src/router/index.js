import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/Home.vue'),
    },
    {
      path: '/main',
      name: 'main',
      component: () => import('@/views/Main.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/contratos',
      name: 'contratos',
      component: () => import('@/views/Contratos.vue'),
      meta: { requiresAuth: true },
    },
  ],
})

export default router
