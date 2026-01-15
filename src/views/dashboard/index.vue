<template>
  <div class="dashboard-container" v-loading="loading">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-value">{{ formatNumber(stats.total_users) }}</div>
            <div class="stat-label">总用户数</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-value">{{ formatNumber(stats.today_active_users) }}</div>
            <div class="stat-label">今日活跃</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-value">{{ formatCurrency(stats.today_transaction_amount) }}</div>
            <div class="stat-label">今日交易额</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-value">{{ formatNumber(stats.pending_reviews) }}</div>
            <div class="stat-label">待审核</div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>用户增长趋势</span>
          </template>
          <div ref="userChartRef" style="height: 300px"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>交易统计</span>
          </template>
          <div ref="transactionChartRef" style="height: 300px"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'
import { getDashboardStatistics, type DashboardStatisticsData } from '@/api/dashboard'

const loading = ref(false)

const stats = ref<DashboardStatisticsData>({
  total_users: 0,
  today_active_users: 0,
  today_transaction_amount: 0,
  pending_reviews: 0,
  user_growth: [],
  transaction_breakdown: [],
})

const userChartRef = ref<HTMLDivElement | null>(null)
const transactionChartRef = ref<HTMLDivElement | null>(null)

let userChart: echarts.ECharts | null = null
let transactionChart: echarts.ECharts | null = null

const formatNumber = (n: number) => {
  return (n || 0).toLocaleString()
}

const formatCurrency = (n: number) => {
  return `¥${(n || 0).toLocaleString()}`
}

const renderCharts = () => {
  if (userChartRef.value) {
    if (!userChart) userChart = echarts.init(userChartRef.value)
    const xAxisData = (stats.value.user_growth || []).map((p) => p.label)
    const seriesData = (stats.value.user_growth || []).map((p) => p.value)

    userChart.setOption({
      xAxis: {
        type: 'category',
        data: xAxisData,
      },
      yAxis: {
        type: 'value',
      },
      series: [
        {
          data: seriesData,
          type: 'line',
          smooth: true,
        },
      ],
      tooltip: {
        trigger: 'axis',
      },
      grid: {
        left: 40,
        right: 20,
        top: 20,
        bottom: 30,
      },
    })
  }

  if (transactionChartRef.value) {
    if (!transactionChart) transactionChart = echarts.init(transactionChartRef.value)

    transactionChart.setOption({
      series: [
        {
          type: 'pie',
          radius: '70%',
          data: (stats.value.transaction_breakdown || []).map((p) => ({
            value: p.value,
            name: p.name,
          })),
        },
      ],
      tooltip: {
        trigger: 'item',
      },
    })
  }
}

const loadDashboard = async () => {
  loading.value = true
  try {
    const res = await getDashboardStatistics()
    if (res.code === 200 && res.data) {
      stats.value = res.data
    }
    renderCharts()
  } catch (e) {
    console.error('加载仪表盘数据失败', e)
    ElMessage.error('加载仪表盘数据失败')
  } finally {
    loading.value = false
  }
}

const handleResize = () => {
  userChart?.resize()
  transactionChart?.resize()
}

onMounted(async () => {
  await loadDashboard()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  userChart?.dispose()
  transactionChart?.dispose()
  userChart = null
  transactionChart = null
})
</script>

<style scoped lang="scss">
.dashboard-container {
  .stat-card {
    .stat-item {
      text-align: center;

      .stat-value {
        font-size: 32px;
        font-weight: bold;
        color: #409eff;
        margin-bottom: 8px;
      }

      .stat-label {
        font-size: 14px;
        color: #909399;
      }
    }
  }
}
</style>

