import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/index.vue'),
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/pages/login.vue'),
    meta: { publicOnly: true },
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/pages/dashboard.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/sites/:slug',
    name: 'site',
    component: () => import('@/pages/site.vue'),
  },
  {
    path: '/editor/:siteId',
    name: 'editor',
    component: () => import('@/pages/editor.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/auth/callback',
    name: 'auth-callback',
    component: () => import('@/pages/auth/callback.vue'),
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Auth guard
router.beforeEach((to, _from, next) => {
  // TODO: implement auth check
  next();
});
