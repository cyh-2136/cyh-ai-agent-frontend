import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import StudyApp from '../views/StudyApp.vue'
import ManusApp from '../views/ManusApp.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/study-app',
    name: 'StudyApp',
    component: StudyApp
  },
  {
    path: '/manus-app',
    name: 'ManusApp',
    component: ManusApp
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
