import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../Views/Home.vue')
  },
  {
    path: '/about-products',
    name: 'AboutProducts',
    component: () => import('../Views/AboutProducts.vue')
  },
  {
    path: '/menu',
    name: 'Menu',
    component: () => import('../Views/Menu.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../Views/Login.vue')
  },
  {
    path: '/sell',
    name: 'Sell',
    component: () => import('../Views/Sell.vue')
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;