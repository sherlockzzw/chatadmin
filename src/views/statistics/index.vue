<template>
  <div class="statistics-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>数据统计</span>
          <el-button type="primary" @click="handleExport">导出报表</el-button>
        </div>
      </template>
      <el-tabs v-model="activeTab">
        <el-tab-pane label="功能使用统计" name="usage">
          <div id="usageChart" style="height: 400px"></div>
        </el-tab-pane>
        <el-tab-pane label="资金流水统计" name="finance">
          <div id="financeChart" style="height: 400px"></div>
        </el-tab-pane>
        <el-tab-pane label="终端统计" name="terminal">
          <div id="terminalChart" style="height: 400px"></div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'

const activeTab = ref('usage')

const handleExport = () => {
  ElMessage.info('导出功能待实现')
}

onMounted(() => {
  // TODO: 初始化图表
})
</script>

<style scoped lang="scss">
.statistics-container {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>

