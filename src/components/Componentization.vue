<template>
  <!-- 组件化介绍页面 -->
  <div class="content-page">
    <div class="page-header">
      <h2>🧩 组件化 (Componentization)</h2>
      <p class="page-subtitle">将UI拆分成独立、可复用的组件，提高代码的可维护性</p>
    </div>

    <div class="content-section">
      <h3>什么是组件化？</h3>
      <p>
        组件化是Vue的核心思想之一。组件允许你将UI拆分成独立、可复用的部分。
        每个组件都有自己的作用域，可以包含自己的模板、逻辑和样式。
      </p>
      <p>
        组件就像积木一样，你可以用小的组件组合成大的应用。这种开发方式让代码更易维护、更易复用。
      </p>
    </div>

    <div class="content-section">
      <h3>单文件组件 (SFC)</h3>
      <p>Vue使用单文件组件（.vue文件），将模板、逻辑和样式组织在一个文件中。</p>
      
      <div class="code-example">
        <h4>组件结构：</h4>
        <pre v-pre><code>&lt;template&gt;
  &lt;!-- HTML模板 --&gt;
  &lt;div class="my-component"&gt;
    &lt;p&gt;{{ message }}&lt;/p&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup&gt;
  // JavaScript逻辑
  import { ref } from 'vue'
  const message = ref('Hello Vue3')
&lt;/script&gt;

&lt;style scoped&gt;
  /* CSS样式 */
  .my-component {
    color: #42b983;
  }
&lt;/style&gt;</code></pre>
      </div>

      <div class="tips">
        <strong>💡 三个部分的作用：</strong>
        <ul>
          <li><code>&lt;template&gt;</code>：定义组件的HTML结构</li>
          <li><code>&lt;script setup&gt;</code>：定义组件的逻辑和数据</li>
          <li><code>&lt;style scoped&gt;</code>：定义组件的样式（scoped表示样式只作用于当前组件）</li>
        </ul>
      </div>
    </div>

    <div class="content-section">
      <h3>组件的使用</h3>
      
      <div class="code-example">
        <h4>1. 导入组件：</h4>
        <pre v-pre><code>&lt;script setup&gt;
// 导入组件
import MyComponent from './components/MyComponent.vue'
import TodoList from './components/TodoList.vue'
&lt;/script&gt;</code></pre>
      </div>

      <div class="code-example">
        <h4>2. 在模板中使用：</h4>
        <pre v-pre><code>&lt;template&gt;
  &lt;div&gt;
    &lt;!-- 使用组件标签 --&gt;
    &lt;MyComponent /&gt;
    &lt;TodoList /&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
      </div>
    </div>

    <div class="content-section">
      <h3>Props - 父组件向子组件传递数据</h3>
      <p>Props允许父组件向子组件传递数据，实现组件间的通信。</p>
      
      <div class="code-example">
        <h4>子组件定义props：</h4>
        <pre v-pre><code>&lt;!-- ChildComponent.vue --&gt;
&lt;template&gt;
  &lt;div&gt;
    &lt;p&gt;姓名：{{ name }}&lt;/p&gt;
    &lt;p&gt;年龄：{{ age }}&lt;/p&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup&gt;
// 定义props
const props = defineProps({
  name: String,
  age: Number
})
&lt;/script&gt;</code></pre>
      </div>

      <div class="code-example">
        <h4>父组件传递props：</h4>
        <pre v-pre><code>&lt;!-- ParentComponent.vue --&gt;
&lt;template&gt;
  &lt;ChildComponent 
    name="张三" 
    :age="20" 
  /&gt;
&lt;/template&gt;

&lt;script setup&gt;
import ChildComponent from './ChildComponent.vue'
&lt;/script&gt;</code></pre>
      </div>
    </div>

    <div class="content-section">
      <h3>Emits - 子组件向父组件传递事件</h3>
      <p>Emits允许子组件向父组件发送事件，实现子组件到父组件的通信。</p>
      
      <div class="code-example">
        <h4>子组件发送事件：</h4>
        <pre v-pre><code>&lt;!-- ChildComponent.vue --&gt;
&lt;template&gt;
  &lt;button @click="handleClick"&gt;点击我&lt;/button&gt;
&lt;/template&gt;

&lt;script setup&gt;
// 定义可以触发的事件
const emit = defineEmits(['click', 'change'])

const handleClick = () => {
  // 触发事件，向父组件发送数据
  emit('click', '按钮被点击了')
}
&lt;/script&gt;</code></pre>
      </div>

      <div class="code-example">
        <h4>父组件监听事件：</h4>
        <pre v-pre><code>&lt;!-- ParentComponent.vue --&gt;
&lt;template&gt;
  &lt;ChildComponent @click="onChildClick" /&gt;
&lt;/template&gt;

&lt;script setup&gt;
const onChildClick = (message) => {
  console.log(message)  // "按钮被点击了"
}
&lt;/script&gt;</code></pre>
      </div>
    </div>

    <div class="content-section">
      <h3>组件的优势</h3>
      <div class="advantages">
        <div class="advantage-item">
          <h4>🔄 可复用性</h4>
          <p>一次定义，多处使用。比如一个按钮组件可以在整个应用中使用。</p>
        </div>
        <div class="advantage-item">
          <h4>📦 可维护性</h4>
          <p>每个组件独立，修改一个组件不会影响其他组件。</p>
        </div>
        <div class="advantage-item">
          <h4>🧪 可测试性</h4>
          <p>可以单独测试每个组件，更容易发现和修复问题。</p>
        </div>
        <div class="advantage-item">
          <h4>👥 团队协作</h4>
          <p>不同开发者可以同时开发不同的组件，提高开发效率。</p>
        </div>
      </div>
    </div>

    <div class="content-section">
      <h3>实际应用示例</h3>
      <p>在TodoList项目中的组件结构：</p>
      
      <div class="code-example">
        <pre v-pre><code>// App.vue - 根组件
&lt;template&gt;
  &lt;div&gt;
    &lt;Home /&gt;        &lt;!-- 首页组件 --&gt;
    &lt;TodoList /&gt;     &lt;!-- TodoList组件 --&gt;
  &lt;/div&gt;
&lt;/template&gt;

// 每个组件都是独立的：
// - Home.vue：展示首页内容
// - TodoList.vue：处理待办事项逻辑
// - 组件之间通过props和emits通信</code></pre>
      </div>
    </div>

    <div class="content-section">
      <h3>组件的作用域样式</h3>
      <p>使用 <code>scoped</code> 可以让样式只作用于当前组件，避免样式污染。</p>
      
      <div class="code-example">
        <pre v-pre><code>&lt;style scoped&gt;
  /* 这个样式只作用于当前组件 */
  .my-class {
    color: red;
  }
&lt;/style&gt;

&lt;!-- 不使用scoped会影响全局 --&gt;
&lt;style&gt;
  /* 这个样式会影响所有组件 */
  .my-class {
    color: red;
  }
&lt;/style&gt;</code></pre>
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

.advantages {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin: 20px 0;
}

.advantage-item {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.advantage-item h4 {
  color: #42b983;
  margin: 0 0 10px 0;
  font-size: 1.2em;
}

.advantage-item p {
  color: #606266;
  margin: 0;
  line-height: 1.6;
  font-size: 0.95em;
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

