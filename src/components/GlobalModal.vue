<template>
  <!-- 浮动按钮，固定在页面右侧 -->
  <button class="floating-trigger" @click="openModal">
    click me😎
  </button>

  <!-- 遮罩层 -->
  <div v-if="isOpen" class="modal-mask">
    <div class="modal-wrapper">
      <div class="modal-header">
        <h3>全局弹窗</h3>
        <button class="close-btn" @click="closeModal">关闭</button>
      </div>
      <div class="modal-content">
        <!-- 预留内容区域 -->
        <p>这里可以展示任意内容（目前为空占位）。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)

const openModal = () => {
  isOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  isOpen.value = false
  document.body.style.overflow = ''
}
</script>

<style scoped>
.floating-trigger {
  position: fixed;
  right: 0px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1000;
  padding: 12px 20px;
  background: linear-gradient(45deg, #4a21ff, #6a06f8, #bf45fc);
  background-size: 400% 400%;
  animation: gradientShift 8s ease infinite;
  color: #fff;
  border: none;
  border-radius: 50px 100px 0 50px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: background 0.3s, transform 0.3s;
}
@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.floating-trigger:hover {
  background: #337ecc;
  transform: translateY(-50%) translateX(-4px);
}

.modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1100;
}

.modal-wrapper {
  width: 80%;
  max-height: 80%;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: fadeIn 0.3s ease;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #f0f0f0;
  background: #f7f9fc;
}

.modal-header h3 {
  margin: 0;
  color: #2c3e50;
}

.close-btn {
  border: none;
  background: none;
  color: #909399;
  font-size: 16px;
  cursor: pointer;
  transition: color 0.2s;
}

.close-btn:hover {
  color: #606266;
}

.modal-content {
  padding: 24px;
  overflow-y: auto;
  flex: 1;
  color: #606266;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

