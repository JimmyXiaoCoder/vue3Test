<template>
  <!-- 计算属性介绍页面 -->
  <div class="content-page">
    <div class="page-header">
      <h2>🧮 计算属性 (Computed)</h2>
      <p class="page-subtitle">自动缓存的计算值，只有依赖改变时才重新计算</p>
    </div>

    <div class="content-section">
      <h3>什么是计算属性？</h3>
      <p>
        计算属性是基于响应式依赖进行缓存的。只有当依赖的响应式数据发生变化时，计算属性才会重新计算。
        如果依赖没有变化，多次访问计算属性会直接返回缓存的结果，而不执行计算函数。
      </p>
    </div>

    <div class="content-section">
      <h3>为什么需要计算属性？</h3>
      <div class="comparison">
        <div class="comparison-item">
          <h4>❌ 在模板中使用表达式</h4>
          <div class="code-example">
            <pre v-pre><code>&lt;template&gt;
  &lt;p&gt;{{ message.split('').reverse().join('') }}&lt;/p&gt;
  &lt;p&gt;{{ message.split('').reverse().join('') }}&lt;/p&gt;
  &lt;p&gt;{{ message.split('').reverse().join('') }}&lt;/p&gt;
&lt;/template&gt;

&lt;!-- 问题：每次渲染都会执行3次计算 --&gt;</code></pre>
          </div>
        </div>

        <div class="comparison-item">
          <h4>✅ 使用计算属性</h4>
          <div class="code-example">
            <pre v-pre><code>&lt;template&gt;
  &lt;p&gt;{{ reversedMessage }}&lt;/p&gt;
  &lt;p&gt;{{ reversedMessage }}&lt;/p&gt;
  &lt;p&gt;{{ reversedMessage }}&lt;/p&gt;
&lt;/template&gt;

&lt;script setup&gt;
import { ref, computed } from 'vue'

const message = ref('Hello')
const reversedMessage = computed(() => {
  return message.value.split('').reverse().join('')
})
// 只有当message改变时才会重新计算
&lt;/script&gt;</code></pre>
          </div>
        </div>
      </div>
    </div>

    <div class="content-section">
      <h3>computed() 基本用法</h3>
      
      <div class="code-example">
        <h4>只读计算属性（推荐）：</h4>
        <pre v-pre><code>import { ref, computed } from 'vue'

// 响应式数据
const firstName = ref('张')
const lastName = ref('三')

// 计算属性：返回一个只读的ref对象
const fullName = computed(() => {
  return firstName.value + lastName.value
})

// 使用
console.log(fullName.value)  // "张三"

// 注意：计算属性是只读的，不能直接赋值
// fullName.value = '李四'  // ❌ 错误！</code></pre>
      </div>

      <div class="code-example">
        <h4>可写的计算属性：</h4>
        <pre v-pre><code>const fullName = computed({
  // getter：读取时执行
  get() {
    return firstName.value + ' ' + lastName.value
  },
  // setter：写入时执行
  set(newValue) {
    const names = newValue.split(' ')
    firstName.value = names[0]
    lastName.value = names[1]
  }
})

// 现在可以赋值了
fullName.value = '李 四'  // ✅ 正确！</code></pre>
      </div>
    </div>

    <div class="content-section">
      <h3>计算属性 vs 方法</h3>
      <div class="tips">
        <strong>计算属性的优势：</strong>
        <ul>
          <li><strong>缓存机制</strong>：只有依赖改变时才重新计算</li>
          <li><strong>性能更好</strong>：避免重复计算</li>
          <li><strong>代码更清晰</strong>：在模板中像属性一样使用</li>
        </ul>
      </div>

      <div class="code-example">
        <h4>对比示例：</h4>
        <pre v-pre><code>// 方法：每次调用都会执行
const getReversedMessage = () => {
  return message.value.split('').reverse().join('')
}
// 模板中：{{ getReversedMessage() }} - 每次渲染都执行

// 计算属性：有缓存
const reversedMessage = computed(() => {
  return message.value.split('').reverse().join('')
})
// 模板中：{{ reversedMessage }} - 只有message改变时才计算</code></pre>
      </div>
    </div>

    <div class="content-section">
      <h3>实际应用示例</h3>
      <p>在TodoList项目中的使用：</p>
      
      <div class="code-example">
        <pre v-pre><code>// 计算已完成的任务数量
const completedCount = computed(() => {
  return todos.value.filter(todo => todo.completed).length
})

// 在模板中使用
&lt;span&gt;已完成: {{ completedCount }}&lt;/span&gt;

// 优势：
// 1. 只有当todos数组改变时才重新计算
// 2. 多次使用completedCount不会重复计算
// 3. 代码更清晰易读</code></pre>
      </div>
    </div>

    <div class="content-section">
      <h3>计算属性的依赖追踪</h3>
      <p>计算属性会自动追踪其内部使用的所有响应式依赖。</p>
      
      <div class="code-example">
        <pre v-pre><code>const a = ref(1)
const b = ref(2)
const c = ref(3)

const sum = computed(() => {
  // 只使用了a和b，没有使用c
  return a.value + b.value
})

// 当a或b改变时，sum会重新计算
a.value = 10  // sum自动更新

// 当c改变时，sum不会重新计算（因为没用到c）
c.value = 100  // sum不变</code></pre>
      </div>
    </div>

    <div class="back-link">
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

.comparison {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin: 20px 0;
}

.comparison-item h4 {
  color: #2c3e50;
  margin-bottom: 10px;
  font-size: 1.1em;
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

@media (max-width: 768px) {
  .comparison {
    grid-template-columns: 1fr;
  }
}
</style>

