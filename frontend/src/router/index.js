import { createRouter, createWebHistory } from 'vue-router'
import PocetnaView from '@/views/PocetnaView.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{ path: '/', name: 'pocetna', component: PocetnaView }],
})
