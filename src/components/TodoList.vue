<template>
  <div class="todo-container">
    <!-- 输入区域 -->
    <div class="input-section">
      <!-- v-model双向绑定 -->
      <!-- v-model是Vue的指令，用于实现表单元素和数据的双向绑定 -->
      <!-- 当输入框内容改变时，newTodo会自动更新；当newTodo改变时，输入框也会更新 -->
      <input
        v-model="newTodo"
        @keyup.enter="addTodo"
        type="text"
        placeholder="输入待办事项，按回车添加..."
        class="todo-input"
      />
      
      <!-- @click事件监听 -->
      <!-- @click是v-on:click的简写，用于监听点击事件 -->
      <button @click="addTodo" class="add-btn">添加</button>
    </div>

    <!-- 统计信息 -->
    <!-- 使用插值表达式 {{ }} 显示数据 -->
    <!-- Vue会自动追踪这些数据的变化，当数据改变时，视图会自动更新（响应式） -->
    <div class="stats">
      <span>总计: {{ todos.length }}</span>
      <span>已完成: {{ completedCount }}</span>
      <span>未完成: {{ todos.length - completedCount }}</span>
    </div>

    <!-- 待办事项列表 -->
    <!-- v-if条件渲染 -->
    <!-- v-if指令用于条件性地渲染元素，如果todos.length为0，则不显示列表 -->
    <div v-if="todos.length === 0" class="empty-state">
      <p>暂无待办事项，开始添加吧！</p>
    </div>

    <!-- v-for列表渲染 -->
    <!-- v-for是Vue的列表渲染指令，用于遍历数组或对象 -->
    <!-- :key是必需的，用于帮助Vue识别每个列表项，提高渲染性能 -->
    <!-- (todo, index) 表示遍历todos数组，todo是当前项，index是索引 -->
    <ul v-else class="todo-list">
      <li
        v-for="(todo, index) in todos"
        :key="todo.id"
        class="todo-item"
        :class="{ completed: todo.completed }"
      >
        <!-- :class动态类绑定 -->
        <!-- :class是v-bind:class的简写，用于动态绑定CSS类 -->
        <!-- { completed: todo.completed } 表示当todo.completed为true时，添加completed类 -->

        <!-- 复选框 -->
        <!-- v-model绑定到todo.completed，实现完成状态的切换 -->
        <input
          type="checkbox"
          v-model="todo.completed"
          class="todo-checkbox"
        />

        <!-- 待办事项文本 -->
        <!-- v-if和v-else条件渲染 -->
        <!-- 根据todo.completed的值，显示不同的内容 -->
        <span v-if="!todo.completed" class="todo-text">{{ todo.text }}</span>
        <span v-else class="todo-text completed-text">
          <s>{{ todo.text }}</s>
        </span>

        <!-- 删除按钮 -->
        <!-- @click.stop阻止事件冒泡 -->
        <!-- .stop是事件修饰符，阻止点击事件向上传播 -->
        <button @click.stop="deleteTodo(index)" class="delete-btn">删除</button>
      </li>
    </ul>

    <!-- 批量操作按钮 -->
    <div v-if="todos.length > 0" class="actions">
      <!-- 计算属性computedCount的使用 -->
      <button @click="clearCompleted" class="action-btn" :disabled="completedCount === 0">
        清除已完成
      </button>
      <button @click="clearAll" class="action-btn danger">清除全部</button>
    </div>
  </div>
</template>

<script setup>
// 引入Vue3的响应式API
// ref用于创建响应式的引用类型数据（基本类型和对象都可以）
// computed用于创建计算属性，当依赖的数据改变时，计算属性会自动重新计算
import { ref, computed } from 'vue'

// 使用ref创建响应式数据
// ref()返回一个响应式引用对象，需要通过.value访问其值
// 但在模板中，Vue会自动解包，可以直接使用newTodo而不需要.value
const newTodo = ref('')

// 待办事项列表
// 初始化为一个包含示例数据的数组
const todos = ref([
  { id: 1, text: '学习Vue3基础语法', completed: false },
  { id: 2, text: '理解响应式原理', completed: false },
  { id: 3, text: '掌握组件化开发', completed: true }
])

// 用于生成唯一ID的计数器
let nextId = 4

// 添加待办事项的方法
// 在setup语法糖中，函数可以直接定义，会自动暴露给模板
const addTodo = () => {
  //  trim()去除首尾空格
  const text = newTodo.value.trim()
  
  // 如果输入为空，则不添加
  if (text === '') {
    return
  }

  // 向todos数组添加新项
  // 使用push方法添加，由于todos是响应式的，视图会自动更新
  todos.value.push({
    id: nextId++,
    text: text,
    completed: false
  })

  // 清空输入框
  newTodo.value = ''
}

// 删除待办事项的方法
// index参数是待删除项的索引
const deleteTodo = (index) => {
  // 使用splice方法删除数组中的指定项
  // splice(index, 1) 表示从index位置开始，删除1个元素
  todos.value.splice(index, 1)
}

// 计算属性：已完成的数量
// computed是Vue的计算属性，它会缓存结果，只有当依赖的数据改变时才重新计算
// 这里依赖todos数组，当todos改变时，completedCount会自动重新计算
const completedCount = computed(() => {
  // filter()方法过滤出completed为true的项，然后返回数组长度
  return todos.value.filter(todo => todo.completed).length
})

// 清除所有已完成的待办事项
const clearCompleted = () => {
  // filter()方法返回一个新数组，只包含completed为false的项
  // 由于todos是响应式的，重新赋值后视图会自动更新
  todos.value = todos.value.filter(todo => !todo.completed)
}

// 清除所有待办事项
const clearAll = () => {
  // 直接清空数组
  todos.value = []
}
</script>

<style scoped>
.todo-container {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 24px;
}

.input-section {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.todo-input {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #e1e8ed;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.todo-input:focus {
  outline: none;
  border-color: #42b983;
}

.add-btn {
  padding: 12px 24px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.add-btn:hover {
  background: #35a372;
}

.stats {
  display: flex;
  justify-content: space-around;
  padding: 12px;
  background: #f5f7fa;
  border-radius: 6px;
  margin-bottom: 20px;
  font-size: 14px;
  color: #606266;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #909399;
}

.todo-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.todo-item {
  display: flex;
  align-items: center;
  padding: 12px;
  margin-bottom: 8px;
  background: #f9fafb;
  border-radius: 6px;
  transition: all 0.3s;
}

.todo-item:hover {
  background: #f0f2f5;
}

.todo-item.completed {
  opacity: 0.7;
}

.todo-checkbox {
  margin-right: 12px;
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.todo-text {
  flex: 1;
  font-size: 16px;
  color: #303133;
}

.completed-text {
  color: #909399;
}

.delete-btn {
  padding: 6px 12px;
  background: #f56c6c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

.delete-btn:hover {
  background: #e45050;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
  justify-content: center;
}

.action-btn {
  padding: 10px 20px;
  background: #409eff;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

.action-btn:hover:not(:disabled) {
  background: #337ecc;
}

.action-btn:disabled {
  background: #c0c4cc;
  cursor: not-allowed;
}

.action-btn.danger {
  background: #f56c6c;
}

.action-btn.danger:hover {
  background: #e45050;
}
</style>

