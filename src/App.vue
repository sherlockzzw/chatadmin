<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/user'

const router = useRouter()
const userStore = useUserStore()

/**
 * 应用初始化
 * 如果已登录但用户信息不存在，尝试加载用户信息
 */
onMounted(async () => {
  // 如果有token但没有用户信息，尝试加载用户信息
  if (userStore.token && !userStore.userInfo) {
    const success = await userStore.loadUserInfo()
    if (!success) {
      // 如果加载失败，可能是token过期，跳转到登录页
      router.push('/login')
    }
  }
})
</script>

<style scoped></style>

