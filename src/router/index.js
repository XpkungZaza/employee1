import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import AuthLayout from '@/layouts/AuthLayout.vue'
import MainLayout from '@/layouts/MainLayout.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginView.vue'),
    meta: { layout: AuthLayout, public: true }
  },
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: { layout: MainLayout, requiresAuth: true }
  },
  {
    path: '/hr-admin',
    name: 'HrAdmin',
    component: () => import('@/views/HrAdminView.vue'),
    meta: { layout: MainLayout, requiresAuth: true, roles: ['HR', 'ADMIN'] }
  },
  {
    path: '/ratee',
    name: 'Ratee',
    component: () => import('@/views/RateeView.vue'),
    meta: { layout: MainLayout, requiresAuth: true, roles: ['RATEE', 'HR', 'ADMIN'] }
  },
  {
    path: '/evaluator',
    name: 'Evaluator',
    component: () => import('@/views/EvaluatorView.vue'),
    meta: { layout: MainLayout, requiresAuth: true, roles: ['EVALUATOR', 'HR', 'ADMIN'] }
  },
  {
    path: '/reports',
    name: 'Reports',
    component: () => import('@/views/ReportsView.vue'),
    meta: { layout: MainLayout, requiresAuth: true, roles: ['HR', 'ADMIN'] }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('@/views/HrAdminView.vue'),
    meta: { layout: MainLayout, requiresAuth: true, roles: ['HR', 'ADMIN'] }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated

  if (to.meta.requiresAuth && !isAuthenticated) {
    return next({ name: 'Login', query: { redirect: to.fullPath } })
  }

  if (to.meta.roles && isAuthenticated) {
    const userRole = authStore.user?.role || ''
    const allowed = to.meta.roles.includes(userRole)
    if (!allowed) {
      return next({ name: 'Dashboard' })
    }
  }

  if (to.name === 'Login' && isAuthenticated) {
    return next({ name: 'Dashboard' })
  }

  next()
})

export default router
