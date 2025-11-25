<template>
  <!-- 模板语法介绍页面 -->
  <div class="content-page">
    <div class="page-header">
      <h2>📝 模板语法 (Template Syntax)</h2>
      <p class="page-subtitle">Vue的模板语法让你可以用声明式的方式将数据渲染到DOM</p>
    </div>

    <div class="content-section">
      <h3>什么是模板语法？</h3>
      <p>
        Vue使用基于HTML的模板语法，允许你声明式地将数据绑定到DOM。
        所有Vue模板都是合法的HTML，可以被浏览器和HTML解析器解析。
      </p>
    </div>

    <div class="content-section">
      <h3>1. 插值表达式 {{ }}</h3>
      <p>使用双大括号 <code>{{ }}</code> 来显示数据，这是数据绑定的最基本形式。</p>
      
      <div class="code-example">
        <h4>基本用法：</h4>
        <pre v-pre><code>&lt;!-- 显示文本 --&gt;
&lt;p&gt;{{ message }}&lt;/p&gt;

&lt;!-- 显示表达式结果 --&gt;
&lt;p&gt;{{ count + 1 }}&lt;/p&gt;
&lt;p&gt;{{ user.name }}&lt;/p&gt;

&lt;!-- 使用JavaScript表达式 --&gt;
&lt;p&gt;{{ message.split('').reverse().join('') }}&lt;/p&gt;</code></pre>
      </div>
    </div>

    <div class="content-section">
      <h3>2. 指令 (Directives)</h3>
      <p>指令是带有 <code>v-</code> 前缀的特殊属性，用于在DOM上应用响应式行为。</p>

      <div class="directive-item">
        <h4>v-if / v-else / v-show - 条件渲染</h4>
        <div class="code-example">
          <pre v-pre><code>&lt;!-- v-if：条件为true时渲染元素 --&gt;
&lt;p v-if="isVisible"&gt;这段文字会显示&lt;/p&gt;

&lt;!-- v-else：与v-if配合使用 --&gt;
&lt;p v-if="count > 0"&gt;有{{ count }}条消息&lt;/p&gt;
&lt;p v-else&gt;没有消息&lt;/p&gt;

&lt;!-- v-show：通过CSS控制显示/隐藏 --&gt;
&lt;p v-show="isVisible"&gt;通过display控制&lt;/p&gt;

&lt;!-- 区别：v-if是条件渲染，v-show是CSS切换 --&gt;</code></pre>
        </div>
      </div>

      <div class="directive-item">
        <h4>v-for - 列表渲染</h4>
        <div class="code-example">
          <pre v-pre><code>&lt;!-- 遍历数组 --&gt;
&lt;li v-for="item in items" :key="item.id"&gt;
  {{ item.name }}
&lt;/li&gt;

&lt;!-- 带索引 --&gt;
&lt;li v-for="(item, index) in items" :key="item.id"&gt;
  {{ index }}: {{ item.name }}
&lt;/li&gt;

&lt;!-- 遍历对象 --&gt;
&lt;li v-for="(value, key) in user" :key="key"&gt;
  {{ key }}: {{ value }}
&lt;/li&gt;

&lt;!-- 注意：必须使用:key绑定唯一标识 --&gt;</code></pre>
        </div>
      </div>

      <div class="directive-item">
        <h4>v-model - 双向绑定</h4>
        <div class="code-example">
          <pre v-pre><code>&lt;!-- 表单输入双向绑定 --&gt;
&lt;input v-model="message" type="text" /&gt;
&lt;textarea v-model="message"&gt;&lt;/textarea&gt;
&lt;select v-model="selected"&gt;
  &lt;option value="A"&gt;选项A&lt;/option&gt;
&lt;/select&gt;

&lt;!-- 复选框 --&gt;
&lt;input v-model="checked" type="checkbox" /&gt;

&lt;!-- v-model会自动同步数据 --&gt;</code></pre>
        </div>
      </div>

      <div class="directive-item">
        <h4>v-bind - 属性绑定</h4>
        <div class="code-example">
          <pre v-pre><code>&lt;!-- 完整语法 --&gt;
&lt;img v-bind:src="imageSrc" /&gt;

&lt;!-- 简写语法（推荐） --&gt;
&lt;img :src="imageSrc" /&gt;
&lt;div :class="{ active: isActive }"&gt;&lt;/div&gt;
&lt;button :disabled="isDisabled"&gt;按钮&lt;/button&gt;</code></pre>
        </div>
      </div>

      <div class="directive-item">
        <h4>v-on - 事件监听</h4>
        <div class="code-example">
          <pre v-pre><code>&lt;!-- 完整语法 --&gt;
&lt;button v-on:click="handleClick"&gt;点击&lt;/button&gt;

&lt;!-- 简写语法（推荐） --&gt;
&lt;button @click="handleClick"&gt;点击&lt;/button&gt;
&lt;input @keyup.enter="submit" /&gt;

&lt;!-- 事件修饰符 --&gt;
&lt;form @submit.prevent="onSubmit"&gt;&lt;/form&gt;
&lt;button @click.stop="doThis"&gt;&lt;/button&gt;</code></pre>
        </div>
      </div>
    </div>

    <div class="content-section">
      <h3>3. 事件修饰符</h3>
      <p>Vue提供了事件修饰符，用于处理常见的DOM事件细节。</p>
      
      <div class="code-example">
        <pre v-pre><code>&lt;!-- .stop - 阻止事件冒泡 --&gt;
&lt;button @click.stop="doThis"&gt;点击&lt;/button&gt;

&lt;!-- .prevent - 阻止默认行为 --&gt;
&lt;form @submit.prevent="onSubmit"&gt;&lt;/form&gt;

&lt;!-- .enter - 按键修饰符 --&gt;
&lt;input @keyup.enter="submit" /&gt;

&lt;!-- 可以链式调用 --&gt;
&lt;a @click.stop.prevent="doThat"&gt;链接&lt;/a&gt;</code></pre>
      </div>
    </div>

    <div class="content-section">
      <h3>实际应用示例</h3>
      <p>在TodoList项目中的使用：</p>
      
      <div class="code-example">
        <pre v-pre><code>&lt;!-- 使用v-for渲染列表 --&gt;
&lt;li v-for="(todo, index) in todos" :key="todo.id"&gt;
  &lt;input v-model="todo.completed" type="checkbox" /&gt;
  &lt;span v-if="!todo.completed"&gt;{{ todo.text }}&lt;/span&gt;
  &lt;button @click="deleteTodo(index)"&gt;删除&lt;/button&gt;
&lt;/li&gt;

&lt;!-- 使用v-model双向绑定输入 --&gt;
&lt;input v-model="newTodo" @keyup.enter="addTodo" /&gt;</code></pre>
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

.directive-item {
  margin-bottom: 30px;
}

.directive-item h4 {
  color: #2c3e50;
  margin-bottom: 10px;
  font-size: 1.2em;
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

