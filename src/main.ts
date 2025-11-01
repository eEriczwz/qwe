import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// 引入全局样式
import '@/assets/styles/index.scss'

const app = createApp(App)

// 全局注册
app.use(createPinia())
app.use(router)
app.use(ElementPlus)

app.mount('#app')