<template>
    <div>
        <h1>{{ name }}</h1>
        <button @click="name = 'vue3.5'">点击</button>
    </div>
    <div class="back-link">
      <button @click="goToHome" class="back-btn">← 返回首页</button>
    </div>
</template>
<script setup>
import { ref } from 'vue'
    
import { useRouter } from 'vue-router'
const name = ref('vue3')
// 获取路由实例
const router = useRouter()
// 返回首页的函数
const goToHome = () => {
  router.push('/home')
}

</script>

<style scoped>
.back-link {
  text-align: center;
  margin-top: 40px;
  padding-top: 30px;
  border-top: 2px solid #ffffff;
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
</style>