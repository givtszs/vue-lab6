import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductsView from '../views/ProductsView.vue'
import ProductDetailsView from '../views/ProductDetailsView.vue'
import LoginPage from '../pages/LoginPage.vue'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
      meta: { requiresGuest: true }
    },
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue')
    },
    {
      path: '/products',
      name: 'products',
      component: ProductsView,
      meta: { requiresAuth: true },
      props: (route) => ({ categoryId: route.query.categoryId })
    },
    {
      path: '/products/:id',
      name: 'products.show',
      component: ProductDetailsView,
      meta: { requiresAuth: true },
      props: true
    }
  ]
})

router.beforeEach((to, from) => {
  const auth = useAuthStore()

  // handle guest only routes
  if (to.meta.requiresGuest && auth.isAuthenticated) {
    return { name: 'home' }
  }

  // handle auth only routes
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'login' }
  }

  return true
})

export default router
