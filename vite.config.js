import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Vite配置文件
// 这里配置了Vue插件，让Vite能够处理.vue文件
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3000, // 开发服务器端口
    open: true  // 自动打开浏览器
  }
})

