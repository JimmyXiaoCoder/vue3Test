<template>
  <!-- 响应式数据介绍页面 -->
  <div class="content-page">
    <div class="page-header">
      <h2>📊 响应式数据 (Reactivity)</h2>
      <p class="page-subtitle">Vue3的核心特性之一，让数据变化自动更新视图</p>
    </div>

    <div class="content-section">
      <h3>什么是响应式数据？</h3>
      <p>
        响应式数据是Vue的核心概念。当你修改数据时，Vue会自动检测变化并更新所有使用该数据的地方。
        这意味着你不需要手动操作DOM，只需要关注数据的变化。
      </p>
    </div>

    <div class="content-section">
      <h3>ref() - 创建响应式引用</h3>
      <p><code>ref()</code> 用于创建响应式的引用类型数据，可以存储基本类型（字符串、数字等）或对象。</p>
      
      <div class="code-example">
        <h4>基本用法：</h4>
        <pre v-pre><code>// 引入ref
import { ref } from 'vue'

// 创建响应式数据
const count = ref(0)
const message = ref('Hello Vue3')
const user = ref({ name: '张三', age: 20 })

// 在模板中使用（自动解包，不需要.value）
// {{ count }}

// 在script中访问需要.value
count.value++  // 修改数据
console.log(count.value)  // 读取数据</code></pre>
      </div>

      <div class="tips">
        <strong>💡 重要提示：</strong>
        <ul>
          <li>在模板中使用时，Vue会自动解包，直接使用变量名即可</li>
          <li>在script中访问时，需要使用 <code>.value</code></li>
          <li>ref返回的是一个响应式引用对象，不是原始值</li>
        </ul>
      </div>
    </div>

    <div class="content-section">
      <h3>reactive() - 创建响应式对象</h3>
      <p><code>reactive()</code> 用于创建响应式的对象，只能用于对象类型。</p>
      
      <div class="code-example">
        <h4>基本用法：</h4>
        <pre v-pre><code>// 引入reactive
import { reactive } from 'vue'

// 创建响应式对象
const state = reactive({
  name: 'Vue3',
  version: '3.4',
  features: ['Composition API', '响应式系统']
})

// 直接访问属性，不需要.value
state.name = 'Vue 3.4'
console.log(state.version)</code></pre>
      </div>

      <div class="tips">
        <strong>ref vs reactive：</strong>
        <ul>
          <li><code>ref</code> 可以用于任何类型，访问时需要 <code>.value</code></li>
          <li><code>reactive</code> 只能用于对象，直接访问属性</li>
          <li>推荐：基本类型用 <code>ref</code>，对象用 <code>reactive</code></li>
        </ul>
      </div>
    </div>

    <div class="content-section">
      <h3>实际应用示例</h3>
      <p>在TodoList项目中，我们使用 <code>ref</code> 来管理待办事项列表：</p>
      
      <div class="code-example">
        <pre v-pre><code>// 创建响应式的待办事项列表
const todos = ref([
  { id: 1, text: '学习Vue3', completed: false }
])

// 添加新待办事项
const addTodo = () => {
  todos.value.push({
    id: Date.now(),
    text: newTodo.value,
    completed: false
  })
}

// 当todos改变时，视图会自动更新！</code></pre>
      </div>
    </div>

    <div class="back-link">
      <!-- 使用router.push跳转回首页 -->
      <button @click="goToHome" class="back-btn">← 返回首页</button>
    </div>
  </div>
</template>

<script setup>
// 使用useRouter获取路由实例，用于编程式导航
import { useRouter } from 'vue-router'

// 获取路由实例
const router = useRouter()

// 返回首页的函数
const goToHome = () => {
  router.push('/home')
}
</script>

<style scoped>
.content-page {
  padding: 30px;
  max-width: 900px;
  margin: 0 auto;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
  padding-bottom: 20px;
  border-bottom: 2px solid #e1e8ed;
}

.page-header h2 {
  color: #2c3e50;
  margin: 0 0 10px 0;
  font-size: 2.2em;
}

.page-subtitle {
  color: #7f8c8d;
  font-size: 1.1em;
  margin: 0;
}

.content-section {
  margin-bottom: 40px;
}

.content-section h3 {
  color: #42b983;
  margin-bottom: 15px;
  font-size: 1.5em;
  border-left: 4px solid #42b983;
  padding-left: 15px;
}

.content-section p {
  color: #606266;
  line-height: 1.8;
  font-size: 1.05em;
  margin-bottom: 15px;
}

.code-example {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 20px;
  margin: 20px 0;
  border-left: 4px solid #42b983;
}

.code-example h4 {
  color: #2c3e50;
  margin: 0 0 15px 0;
  font-size: 1.1em;
}

.code-example pre {
  margin: 0;
  overflow-x: auto;
}

.code-example code {
  font-family: 'Courier New', monospace;
  font-size: 0.9em;
  line-height: 1.6;
  color: #e83e8c;
}

.tips {
  background: #e8f5e9;
  border-radius: 8px;
  padding: 20px;
  margin: 20px 0;
}

.tips strong {
  color: #2e7d32;
  display: block;
  margin-bottom: 10px;
}

.tips ul {
  margin: 10px 0 0 0;
  padding-left: 20px;
}

.tips li {
  color: #495057;
  line-height: 1.8;
  margin-bottom: 8px;
}

.tips code {
  background: #fff;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  color: #e83e8c;
}

.back-link {
  text-align: center;
  margin-top: 40px;
  padding-top: 30px;
  border-top: 2px solid #e1e8ed;
}

.back-btn {
  padding: 12px 24px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.back-btn:hover {
  background: #35a372;
}
</style>

