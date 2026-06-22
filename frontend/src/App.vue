<script setup lang="ts">


</script>

<template>
<!--  mode="out-in"：先让旧页面滑走，再显示新页面，不会重叠
  name="page-fade-slide" 必须和 transition.css 里类名前缀完全一致-->
  <!-- 固定包裹router-view，所有路由页面自动套用动画 -->
  <router-view v-slot="{ Component , route}">
    <Transition :name="route.meta.transitionName" mode="out-in">
      <component :is="Component" />
    </Transition>
  </router-view>
</template>
