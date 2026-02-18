import { createRouter, createWebHistory } from 'vue-router';
import CreateRequest from '/src/pages/CreateRequest.vue';
import DispatcherPanel from '/src/pages/DispatcherPanel.vue';
import MasterPanel from '/src/pages/MasterPanel.vue';

const routes = [
  { path: '/', redirect: '/create' },
  { path: '/create', component: CreateRequest },
  { path: '/dispatcher', component: DispatcherPanel },
  { path: '/master', component: MasterPanel },
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;