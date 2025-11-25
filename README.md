# Vue3 TodoList 学习示例

这是一个使用Vue3编写的TodoList应用，包含详细的中文注释，非常适合初学者学习Vue3的核心特性和语法。

## 功能特性

- ✅ 添加待办事项
- ✅ 标记完成/未完成
- ✅ 删除待办事项
- ✅ 统计信息显示
- ✅ 清除已完成事项
- ✅ 清除全部事项

## 技术栈

- **Vue 3** - 渐进式JavaScript框架
- **Vue Router 4** - Vue3的官方路由管理器
- **Vite** - 下一代前端构建工具
- **Composition API** - Vue3的新特性，使用`<script setup>`语法

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

启动后，浏览器会自动打开 `http://localhost:3000`，你就可以看到TodoList应用了。

### 3. 构建生产版本

```bash
npm run build
```

### 4. 预览生产版本

```bash
npm run preview
```

## Vue3核心特性学习点

### 1. 响应式数据 (Reactivity)
- 使用 `ref()` 创建响应式数据
- 数据改变时，视图自动更新

### 2. 模板语法
- **插值表达式** `{{ }}` - 显示数据
- **指令** - `v-if`, `v-for`, `v-model`, `v-bind`, `v-on`
- **事件修饰符** - `.stop`, `.enter`

### 3. 计算属性 (Computed)
- 使用 `computed()` 创建计算属性
- 自动缓存，只有依赖改变时才重新计算

### 4. 组件化开发
- 单文件组件 (`.vue`文件)
- 组件导入和使用
- Props和Events（本示例未涉及，可扩展学习）

### 5. Composition API
- `<script setup>` 语法糖
- 更灵活的逻辑组织方式

### 6. Vue Router 路由
- 使用 `vue-router` 实现页面路由
- 支持浏览器前进后退
- 可以通过URL路径直接访问页面
- 路由路径：
  - `/home` - 首页
  - `/todolist` - TodoList页面
  - `/reactivity` - 响应式数据介绍
  - `/template` - 模板语法介绍
  - `/computed` - 计算属性介绍
  - `/component` - 组件化介绍

## 代码结构

```
frontTest/
├── index.html          # HTML入口文件
├── vite.config.js      # Vite配置文件
├── package.json        # 项目配置和依赖
├── src/
│   ├── main.js        # Vue应用入口
│   ├── App.vue        # 根组件
│   ├── router/
│   │   └── index.js   # 路由配置文件
│   └── components/
│       ├── Home.vue           # 首页组件
│       ├── TodoList.vue       # TodoList组件
│       ├── Reactivity.vue     # 响应式数据介绍
│       ├── TemplateSyntax.vue # 模板语法介绍
│       ├── Computed.vue      # 计算属性介绍
│       └── Componentization.vue # 组件化介绍
└── README.md          # 项目说明
```

## 学习建议

1. **从main.js开始** - 了解Vue应用的创建和挂载
2. **阅读App.vue** - 学习组件的基本结构（template、script、style）
3. **深入TodoList.vue** - 这是核心组件，包含了大部分Vue3特性
4. **尝试修改代码** - 添加新功能，加深理解

## 扩展练习

- 添加编辑功能（双击待办事项可编辑）
- 添加优先级功能
- 添加分类/标签功能
- 使用localStorage保存数据到本地
- 添加动画效果

## 参考资源

- [Vue3官方文档](https://cn.vuejs.org/)
- [Vite官方文档](https://cn.vitejs.dev/)

祝你学习愉快！🎉

