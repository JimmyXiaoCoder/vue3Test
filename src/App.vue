<template>
  <!-- Vue组件的模板部分 -->
  <!-- 这里写HTML结构，可以使用Vue的指令和插值表达式 -->
  <div class="app-container">
    <!-- 标题区域 -->
    <header class="header">
      <h1>📝 Vue3 TodoList</h1>
      <p class="subtitle">学习Vue3的响应式特性和组件化开发</p>
    </header>

    <!-- 标签导航栏 -->
    <!-- 使用router-link替代原来的button，实现路由跳转 -->
    <!-- router-link是Vue Router提供的组件，用于导航 -->
    <!-- to属性指定跳转的路由路径 -->
    <!-- active-class指定激活状态的CSS类名 -->
    <nav class="tabs-nav">
      <router-link
        v-for="tab in tabs"
        :key="tab.path"
        :to="tab.path"
        class="tab-button"
        active-class="active"
      >
        {{ tab.label }}
      </router-link>
    </nav>

    <!-- 内容区域 -->
    <!-- router-view是Vue Router提供的组件，用于显示当前路由对应的组件 -->
    <!-- 当路由改变时，router-view会自动切换显示对应的组件 -->
    <router-view />

    <!-- 全局浮动弹窗 -->
    <GlobalModal />
  </div>
</template>

<script setup>
// <script setup> 是Vue3的Composition API语法糖
// 使用setup语法糖后，不需要手动return，所有顶层变量和函数都会自动暴露给模板

import GlobalModal from './components/GlobalModal.vue'

// 定义主要标签页数据（显示在导航栏）
// 现在使用路由路径而不是组件ID
const tabs = [
  { path: '/home', label: '首页' },
  { path: '/todolist', label: 'TodoList' }
]
</script>

<style scoped>
/* scoped样式：只作用于当前组件，不会影响其他组件 */
/* 这是Vue的样式作用域特性，避免样式污染 */

.app-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
}

.header {  
  text-align: center;
  margin-bottom: 30px;
}

.header h1 {
  color: #2c3e50;
  margin: 0;
  font-size: 2.5em;
}

.subtitle {
  color: #7f8c8d;
  margin-top: 10px;
  font-size: 0.9em;
}

/* 标签导航栏样式 */
.tabs-nav {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  border-bottom: 2px solid #e1e8ed;
  padding-bottom: 0;
}

.tab-button {
  padding: 12px 24px;
  background: transparent;
  border: none;
  border-bottom: 3px solid transparent;
  font-size: 16px;
  font-weight: 500;
  color: #606266;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  top: 2px;
  text-decoration: none; /* 移除router-link默认的下划线 */
  display: inline-block;
}

/* 激活状态的标签样式 */
/* router-link会自动添加active-class指定的类名 */
.tab-button.active {
  color: #42b983;
  border-bottom-color: #42b983;
  font-weight: 600;
}

.tab-button:hover {
  color: #42b983;
  background: #f0f9ff;
}

.tab-button:focus {
  outline: none;
}
</style>

