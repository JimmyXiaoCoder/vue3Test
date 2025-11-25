// Vue Router配置文件
// 这里定义了应用的所有路由规则

// 引入Vue Router的createRouter和createWebHistory
// createRouter用于创建路由实例
// createWebHistory用于创建HTML5历史模式的路由（支持浏览器前进后退）
import { createRouter, createWebHistory } from 'vue-router'

// 引入所有页面组件
import Home from '../components/Home.vue'
import TodoList from '../components/TodoList.vue'
import Reactivity from '../components/Reactivity.vue'
import TemplateSyntax from '../components/TemplateSyntax.vue'
import Computed from '../components/Computed.vue'
import Componentization from '../components/Componentization.vue'
import VueThreeeTest from '../components/vueThreeeTest.vue'

// 定义路由配置数组
// 每个路由对象包含path（路径）和component（组件）
const routes = [
  {
    path: '/',
    // 重定向到/home，这样访问根路径时会自动跳转到首页
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'Home',
    component: Home,
    // meta可以存储路由的元信息，比如页面标题
    meta: { title: '首页' }
  },
  {
    path: '/todolist',
    name: 'TodoList',
    component: TodoList,
    meta: { title: 'TodoList' }
  },
  {
    path: '/reactivity',
    name: 'Reactivity',
    component: Reactivity,
    meta: { title: '响应式数据' }
  },
  {
    path: '/template',
    name: 'TemplateSyntax',
    component: TemplateSyntax,
    meta: { title: '模板语法' }
  },
  {
    path: '/computed',
    name: 'Computed',
    component: Computed,
    meta: { title: '计算属性' }
  },
  {
    path: '/vueThreeeTest',
    name: 'VueThreeeTest',
    component: VueThreeeTest,
    meta: { title: 'vue3语法效果展示' }
  },
  {
    path: '/component',
    name: 'Componentization',
    component: Componentization,
    meta: { title: '组件化' }
  },
  {
    // 404页面处理：匹配所有未定义的路由
    path: '/:pathMatch(.*)*',
    redirect: '/home'
  }
]

// 创建路由实例
const router = createRouter({
  // 使用HTML5历史模式
  // 这样URL会显示为 /home 而不是 /#/home
  history: createWebHistory(),
  // 传入路由配置
  routes
})

// 导出路由实例，供main.js使用
export default router

