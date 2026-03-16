import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Input from '../views/Input.vue'
import History from '../views/History.vue'
import Detail from '../views/Detail.vue'
import Chart from '../views/Chart.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/input',
    name: 'Input',
    component: Input
  },
  {
    path: '/history',
    name: 'History',
    component: History
  },
  {
    path: '/detail/:id',
    name: 'Detail',
    component: Detail
  },
  {
    path: '/chart',
    name: 'Chart',
    component: Chart
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
