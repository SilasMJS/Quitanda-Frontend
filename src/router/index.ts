import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return savedPosition || { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue')
    },
    {
      path: '/quem-somos',
      name: 'quem-somos',
      component: () => import('../views/QuemSomosView.vue')
    },

    {
      path: '/vitrine',
      name: 'vitrine',
      component: () => import('../views/VitrineView.vue')
    },
    {
      path: '/vendedores',
      name: 'vendedores',
      component: () => import('../views/SellersView.vue')
    },
    {
      path: '/produtos',
      name: 'produtos',
      component: () => import('../views/ProductsView.vue')
    },
    {
      path: '/comunidades',
      name: 'comunidades',
      component: () => import('../views/CommunitiesView.vue')
    },
    {
      path: '/community/:id',
      name: 'community',
      component: () => import('../views/CommunityView.vue')
    },
    {
      path: '/map',
      name: 'map',
      component: () => import('../views/MapView.vue')
    },
    {
      path: '/producer/:id',
      name: 'producer',
      component: () => import('../views/ProducerView.vue')
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('../views/CartView.vue')
    }
  ]
})

export default router
