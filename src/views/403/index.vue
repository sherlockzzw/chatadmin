<template>
  <div class="forbidden-container">
    <div class="forbidden-content">
      <div class="forbidden-icon">
        <el-icon :size="120" color="#909399">
          <Lock />
        </el-icon>
      </div>
      <h1 class="forbidden-title">403</h1>
      <p class="forbidden-desc">抱歉，您没有权限访问此页面</p>
      <div class="forbidden-actions">
        <el-button type="primary" @click="goBack">返回上一页</el-button>
        <el-button @click="goHome">返回首页</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { Lock } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

/**
 * 返回上一页
 */
const goBack = () => {
  const from = route.query.from as string
  if (from) {
    router.push(from)
  } else {
    router.go(-1)
  }
}

/**
 * 返回首页
 */
const goHome = () => {
  router.push('/dashboard')
}
</script>

<style scoped lang="scss">
.forbidden-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #f0f2f5;

  .forbidden-content {
    text-align: center;
    padding: 40px;

    .forbidden-icon {
      margin-bottom: 20px;
    }

    .forbidden-title {
      font-size: 72px;
      font-weight: bold;
      color: #303133;
      margin: 0 0 20px 0;
    }

    .forbidden-desc {
      font-size: 16px;
      color: #606266;
      margin: 0 0 40px 0;
    }

    .forbidden-actions {
      display: flex;
      gap: 12px;
      justify-content: center;
    }
  }
}
</style>
