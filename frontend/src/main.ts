import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './styles/v89.css'

import Overview from './views/Overview.vue'
const Networks = () => import('./views/Networks.vue')
const Detections = () => import('./views/Detections.vue')
const Diagnosis = () => import('./views/Diagnosis.vue')

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/overview' },
    { path: '/overview', component: Overview },
    { path: '/networks', component: Networks },
    { path: '/detections', component: Detections },
    { path: '/diagnosis', component: Diagnosis },
    { path: '/:pathMatch(.*)*', redirect: '/overview' },
  ],
})

createApp(App).use(router).mount('#app')
