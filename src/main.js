import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Urutan impor penting: tokens.css harus mendahului base.css (#5)
import './styles/tokens.css'
import './styles/base.css'
import './styles/editorial.css'

const app = createApp(App)

app.use(router)
app.mount('#app')
