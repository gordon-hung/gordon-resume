import { createRouter, createWebHistory } from 'vue-router'
import ResumePage from '@/views/ResumePage.vue'

// The resume is a single page; sections are reached through in-page anchors (#about, #skills ...).
const routes = [
  { path: '/', name: 'Resume', component: ResumePage },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) return { el: to.hash, top: 70, behavior: 'smooth' }
    return savedPosition ?? { top: 0 }
  },
})
