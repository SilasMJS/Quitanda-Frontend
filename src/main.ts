import { createApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue, { type PrimeVueConfiguration } from 'primevue/config';
import './index.css'

import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use<PrimeVueConfiguration>(PrimeVue, {
    unstyled: true,
})
app.use(createPinia())
app.use(router)

app.mount('#app')
