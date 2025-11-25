// 引入Vue的createApp函数
// createApp是Vue3的新API，用于创建Vue应用实例
import { createApp } from 'vue'

// 引入根组件App.vue
import App from './App.vue'

// 引入路由配置
import router from './router'

// 创建Vue应用实例
// 在Vue3中，我们使用createApp()来创建应用，而不是Vue2中的new Vue()
const app = createApp(App)

// 使用路由插件
// app.use()用于注册插件，这里注册了Vue Router
// 注册后，整个应用就可以使用路由功能了
app.use(router)

// 将应用挂载到id为'app'的DOM元素上
// mount()方法会将Vue组件渲染到指定的DOM元素中
app.mount('#app')

