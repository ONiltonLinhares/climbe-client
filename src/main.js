import './assets/main.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import vue3GoogleLogin from 'vue3-google-login'
import piniaPluginPersistedState from 'pinia-plugin-persistedstate'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import VCalendar from 'v-calendar'
import 'v-calendar/dist/style.css'

import App from './App.vue'
import router from './router'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(vue3GoogleLogin, {
  clientId: '21849832025-3f2rrm74kms6gjhjcrh89is8358tg9b8.apps.googleusercontent.com',
})
pinia.use(piniaPluginPersistedState)
app.use(VCalendar, {})
app.mount('#app')
