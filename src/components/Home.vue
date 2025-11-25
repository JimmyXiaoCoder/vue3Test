<template>
  <!-- 首页组件 -->
  <div class="home-container">
    <!-- 欢迎区域 -->
    <div class="welcome-section">
      <h2>👋 欢迎使用 Vue3 TodoList</h2>
      <p class="welcome-text">
        这是一个用于学习Vue3的示例应用，展示了Vue3的核心特性和语法。
      </p>
    </div>

    <!-- 功能介绍 -->
    <div class="features-section">
      <h3>✨ 功能特性</h3>
      <ul class="features-list">
        <li>📝 添加和管理待办事项</li>
        <li>✅ 标记任务完成状态</li>
        <li>📊 实时统计任务信息</li>
        <li>🗑️ 删除和批量清除任务</li>
      </ul>
    </div>

    <!-- Vue3特性介绍 -->
    <div class="vue-features-section">
      <h3>🎯 学习要点</h3>
      <div class="vue-features-grid">
        <!-- 响应式数据卡片 - 可点击跳转 -->
        <!-- 使用router.push进行路由跳转，跳转到/reactivity路径 -->
        <div class="feature-card clickable" @click="goToPage('/reactivity')">
          <h4>响应式数据</h4>
          <p>使用 ref() 和 reactive() 创建响应式数据</p>
          <span class="card-hint">点击查看详情 →</span>
        </div>
        <!-- 模板语法卡片 - 可点击跳转 -->
        <div class="feature-card clickable" @click="goToPage('/template')">
          <h4>模板语法</h4>
          <p>v-if, v-for, v-model 等指令的使用</p>
          <span class="card-hint">点击查看详情 →</span>
        </div>
        <!-- 计算属性卡片 - 可点击跳转 -->
        <div class="feature-card clickable" @click="goToPage('/computed')">
          <h4>计算属性</h4>
          <p>computed() 实现自动缓存的计算</p>
          <span class="card-hint">点击查看详情 →</span>
        </div>
        <!-- 组件化卡片 - 可点击跳转 -->
        <div class="feature-card clickable" @click="goToPage('/component')">
          <h4>组件化</h4>
          <p>单文件组件和组件复用</p>
          <span class="card-hint">点击查看详情 →</span>
        </div>
      </div>
    </div>

    <div class="vue-features-section">
      <h3>😆 预览</h3>
      <div class="vue-features-grid">
        <!-- 响应式数据卡片 - 可点击跳转 -->
        <!-- 使用router.push进行路由跳转，跳转到/reactivity路径 -->
        <div class="feature-card clickable" @click="goToPage('/vueThreeeTest')">
          <h4>效果展示</h4>
          <p>vue3语法效果展示</p>
          <span class="card-hint">点击查看详情 →</span>
        </div>
      </div>
    </div>

    <!-- 快速开始 -->
    <div class="quick-start-section">
      <h3>🚀 快速开始</h3>
      <p>点击上方的"TodoList"标签，开始管理你的待办事项吧！</p>
    </div>
  </div>
</template>

<script setup>
// 首页组件
// 使用useRouter获取路由实例，用于编程式导航
// useRouter是Vue Router提供的组合式API，用于在setup中访问路由
import { useRouter } from 'vue-router'

// 获取路由实例
const router = useRouter()

// 跳转到指定页面的函数
// router.push()用于编程式导航，可以跳转到指定的路由路径
const goToPage = (path) => {
  router.push(path)
}
</script>

<style scoped>
.home-container {
  padding: 20px;
}

.welcome-section {
  text-align: center;
  margin-bottom: 40px;
  padding: 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  color: white;
}

.welcome-section h2 {
  margin: 0 0 15px 0;
  font-size: 2em;
}

.welcome-text {
  font-size: 1.1em;
  opacity: 0.95;
  margin: 0;
}

.features-section,
.vue-features-section,
.quick-start-section {
  margin-bottom: 30px;
}

.features-section h3,
.vue-features-section h3,
.quick-start-section h3 {
  color: #2c3e50;
  margin-bottom: 20px;
  font-size: 1.5em;
}

.features-list {
  list-style: none;
  padding: 0;
  background: #f8f9fa;
  border-radius: 8px;
  padding: 20px;
}

.features-list li {
  padding: 12px 0;
  font-size: 1.1em;
  color: #495057;
  border-bottom: 1px solid #e9ecef;
}

.features-list li:last-child {
  border-bottom: none;
}

.vue-features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.feature-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* 可点击的卡片样式 */
.feature-card.clickable {
  cursor: pointer;
  position: relative;
}

.feature-card.clickable:hover {
  background: #f0f9ff;
  border: 2px solid #42b983;
}

.card-hint {
  display: block;
  margin-top: 10px;
  color: #42b983;
  font-size: 0.85em;
  font-weight: 500;
  opacity: 0;
  transition: opacity 0.3s;
}

.feature-card.clickable:hover .card-hint {
  opacity: 1;
}

.feature-card h4 {
  color: #42b983;
  margin: 0 0 10px 0;
  font-size: 1.2em;
}

.feature-card p {
  color: #606266;
  margin: 0;
  font-size: 0.9em;
  line-height: 1.6;
}

.quick-start-section {
  text-align: center;
  padding: 30px;
  background: #e8f5e9;
  border-radius: 8px;
}

.quick-start-section p {
  font-size: 1.1em;
  color: #2e7d32;
  margin: 0;
}
</style>

