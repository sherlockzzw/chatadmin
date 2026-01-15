<template>
  <div class="statistics-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>数据统计</span>
        </div>
      </template>
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <!-- 功能使用统计 -->
        <el-tab-pane label="功能使用统计" name="usage">
          <div class="chart-controls">
            <el-date-picker
              v-model="usageDateRange"
              type="datetimerange"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              format="YYYY-MM-DD HH:mm:ss"
              value-format="X"
              @change="handleUsageDateChange"
            />
            <el-button type="primary" @click="loadUsageStatistics">查询</el-button>
          </div>
          <div ref="usageChartRef" style="height: 400px; margin-top: 20px"></div>
        </el-tab-pane>

        <!-- 资金流水统计 -->
        <el-tab-pane label="资金流水统计" name="finance">
          <div class="chart-controls">
            <el-date-picker
              v-model="financeDateRange"
              type="datetimerange"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              format="YYYY-MM-DD HH:mm:ss"
              value-format="X"
              @change="handleFinanceDateChange"
            />
            <el-button type="primary" @click="loadFinanceStatistics">查询</el-button>
          </div>
          <div ref="financeChartRef" style="height: 400px; margin-top: 20px"></div>
        </el-tab-pane>

        <!-- 终端统计 -->
        <el-tab-pane label="终端统计" name="terminal">
          <div class="chart-controls">
            <el-date-picker
              v-model="terminalDateRange"
              type="datetimerange"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              format="YYYY-MM-DD HH:mm:ss"
              value-format="X"
              @change="handleTerminalDateChange"
            />
            <el-button type="primary" @click="loadTerminalStatistics">查询</el-button>
          </div>
          <div ref="terminalChartRef" style="height: 400px; margin-top: 20px"></div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, onBeforeUnmount } from 'vue'
import * as echarts from 'echarts'
import {
  getUsageStatistics,
  getFinanceStatistics,
  getTerminalStatistics,
} from '@/api/statistics'

const activeTab = ref('usage')
const usageChartRef = ref<HTMLDivElement>()
const financeChartRef = ref<HTMLDivElement>()
const terminalChartRef = ref<HTMLDivElement>()

let usageChart: echarts.ECharts | null = null
let financeChart: echarts.ECharts | null = null
let terminalChart: echarts.ECharts | null = null

const usageDateRange = ref<[string, string] | null>(null)
const financeDateRange = ref<[string, string] | null>(null)
const terminalDateRange = ref<[string, string] | null>(null)

// 初始化图表
const initCharts = async () => {
  await nextTick()
  if (usageChartRef.value) {
    usageChart = echarts.init(usageChartRef.value)
  }
  if (financeChartRef.value) {
    financeChart = echarts.init(financeChartRef.value)
  }
  if (terminalChartRef.value) {
    terminalChart = echarts.init(terminalChartRef.value)
  }
}

// 加载功能使用统计
const loadUsageStatistics = async () => {
  if (!usageChart) return

  try {
    const params: any = {}
    if (usageDateRange.value) {
      params.start_time = parseInt(usageDateRange.value[0])
      params.end_time = parseInt(usageDateRange.value[1])
    }
    const res = await getUsageStatistics(params)
    if (res.code === 200 && res.data?.usage_data) {
      const data = res.data.usage_data
      const option: echarts.EChartsOption = {
        title: {
          text: '功能使用统计',
          left: 'center',
        },
        tooltip: {
          trigger: 'item',
        },
        legend: {
          orient: 'vertical',
          left: 'left',
        },
        series: [
          {
            name: '使用次数',
            type: 'pie',
            radius: '50%',
            data: Object.entries(data).map(([name, value]) => ({ name, value })),
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
            },
          },
        ],
      }
      usageChart.setOption(option)
    }
  } catch (error) {
    console.error('加载功能使用统计失败:', error)
  }
}

const handleUsageDateChange = () => {
  loadUsageStatistics()
}

// 加载资金流水统计
const loadFinanceStatistics = async () => {
  if (!financeChart) return

  try {
    const params: any = {}
    if (financeDateRange.value) {
      params.start_time = parseInt(financeDateRange.value[0])
      params.end_time = parseInt(financeDateRange.value[1])
    }
    const res = await getFinanceStatistics(params)
    if (res.code === 200 && res.data) {
      const data = res.data
      const option: echarts.EChartsOption = {
        title: {
          text: '资金流水统计',
          left: 'center',
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
          },
          formatter: (params: any) => {
            const value = params[0].value
            return `${params[0].name}<br/>${params[0].seriesName}: ${(value / 100).toFixed(2)} 元`
          },
        },
        xAxis: {
          type: 'category',
          data: ['充值', '提现', '红包', '转账'],
        },
        yAxis: {
          type: 'value',
          axisLabel: {
            formatter: (value: number) => {
              return (value / 100).toFixed(0) + ' 元'
            },
          },
        },
        series: [
          {
            name: '金额',
            type: 'bar',
            data: [
              data.total_recharge,
              data.total_withdraw,
              data.total_redpacket,
              data.total_transfer,
            ],
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#83bff6' },
                { offset: 0.5, color: '#188df0' },
                { offset: 1, color: '#188df0' },
              ]),
            },
          },
        ],
      }
      financeChart.setOption(option)
    }
  } catch (error) {
    console.error('加载资金流水统计失败:', error)
  }
}

const handleFinanceDateChange = () => {
  loadFinanceStatistics()
}

// 加载终端统计
const loadTerminalStatistics = async () => {
  if (!terminalChart) return

  try {
    const params: any = {}
    if (terminalDateRange.value) {
      params.start_time = parseInt(terminalDateRange.value[0])
      params.end_time = parseInt(terminalDateRange.value[1])
    }
    const res = await getTerminalStatistics(params)
    if (res.code === 200 && res.data?.terminal_data) {
      const data = res.data.terminal_data
      const option: echarts.EChartsOption = {
        title: {
          text: '终端统计',
          left: 'center',
        },
        tooltip: {
          trigger: 'item',
        },
        legend: {
          orient: 'vertical',
          left: 'left',
        },
        series: [
          {
            name: '用户数',
            type: 'pie',
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: '#fff',
              borderWidth: 2,
            },
            label: {
              show: false,
              position: 'center',
            },
            emphasis: {
              label: {
                show: true,
                fontSize: '30',
                fontWeight: 'bold',
              },
            },
            labelLine: {
              show: false,
            },
            data: Object.entries(data).map(([name, value]) => ({ name, value })),
          },
        ],
      }
      terminalChart.setOption(option)
    }
  } catch (error) {
    console.error('加载终端统计失败:', error)
  }
}

const handleTerminalDateChange = () => {
  loadTerminalStatistics()
}

// Tab 切换
const handleTabChange = async (tabName: string) => {
  await nextTick()
  if (tabName === 'usage') {
    if (usageChart) {
      loadUsageStatistics()
    }
  } else if (tabName === 'finance') {
    if (financeChart) {
      loadFinanceStatistics()
    }
  } else if (tabName === 'terminal') {
    if (terminalChart) {
      loadTerminalStatistics()
    }
  }
}

// 窗口大小改变时调整图表
const handleResize = () => {
  usageChart?.resize()
  financeChart?.resize()
  terminalChart?.resize()
}

onMounted(async () => {
  await initCharts()
  loadUsageStatistics()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  usageChart?.dispose()
  financeChart?.dispose()
  terminalChart?.dispose()
})
</script>

<style scoped lang="scss">
.statistics-container {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .chart-controls {
    display: flex;
    gap: 10px;
    align-items: center;
  }
}
</style>
