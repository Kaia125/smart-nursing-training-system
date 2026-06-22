<template>
  <div class="register-page">
    <div class="register-wrap">
      <div class="register-title">用户注册</div>
      <form class="register-form" @submit.prevent="handleRegister">
        <div class="form-item">
          <label class="form-label">账号</label>
          <input
              class="form-input account-input"
              v-model="registerForm.account"
              type="text"
              placeholder="请设置账号"
              required
          />
        </div>
        <div class="form-item">
          <label class="form-label">密码</label>
          <input
              class="form-input password-input"
              v-model="registerForm.password"
              type="password"
              placeholder="请设置密码"
              required
          />
        </div>
        <div class="form-item">
          <label class="form-label">确认密码</label>
          <input
              class="form-input repwd-input"
              v-model="registerForm.rePassword"
              type="password"
              placeholder="请再次输入密码"
              required
          />
        </div>
        <div class="form-btn-wrap">
          <button class="submit-btn register-submit" type="submit">注册</button>
        </div>
      </form>
      <div class="register-tip">
        <button @click="goLogin">去登录</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import router from "../router";

// 注册表单数据，仅基础绑定，无校验逻辑
const registerForm = ref({
  account: '',
  password: '',
  rePassword: ''
})

// 跳转回登录页
const goLogin = () => {
  router.push('/login')
}

// 注册提交方法，仅打印数据，无校验、无接口
const handleRegister = () => {
  console.log('注册表单数据：', registerForm.value)
}
</script>

<style scoped>
/* 空白占位，后续自定义样式，无内置颜色 */
</style>