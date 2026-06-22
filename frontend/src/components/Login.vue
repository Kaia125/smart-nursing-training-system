<template>
  <div class="login-page">
    <div class="login-wrap">
      <div class="login-title">用户登录</div>
      <form class="login-form" @submit.prevent="handleLogin">
        <div class="form-item">
          <label class="form-label">账号</label>
          <input
              class="form-input account-input"
              v-model="loginForm.account"
              type="text"
              placeholder="请输入账号"
              required
          />
        </div>
        <div class="form-item">
          <label class="form-label">密码</label>
          <input
              class="form-input password-input"
              v-model="loginForm.password"
              type="password"
              placeholder="请输入密码"
              required
          />
        </div>
        <div class="form-btn-wrap">
          <button class="submit-btn login-submit" type="submit">登录</button>
        </div>
      </form>
      <div class="login-tip">
        <button @click="goRegister">去注册</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import router from "../router";

// 登录表单数据
const loginForm = ref({
  account: '',
  password: ''
})
const goRegister = () => {
  router.push('/register' )
}
// 登录提交方法
const handleLogin = () => {
  console.log('登录表单数据：', loginForm.value)
  // 后续接口请求逻辑写这里
}
</script>

<style scoped>
/* 空样式，仅占位，后续自行填充样式，无默认配色 */
</style>