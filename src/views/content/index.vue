<template>
  <div class="content-container">
    <el-card>
      <template #header>
        <span>内容安全</span>
      </template>
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <!-- 违规内容 -->
        <el-tab-pane label="违规内容" name="violation">
          <el-form :inline="true" :model="violationSearchForm" class="search-form">
            <el-form-item label="类型">
              <el-select v-model="violationSearchForm.type" placeholder="请选择" clearable style="width: 150px">
                <el-option label="表情包" value="emoji" />
                <el-option label="消息" value="message" />
              </el-select>
            </el-form-item>
            <el-form-item label="状态">
              <el-select v-model="violationSearchForm.status" placeholder="请选择" clearable style="width: 150px">
                <el-option label="待处理" value="pending" />
                <el-option label="已处理" value="processed" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleViolationSearch">查询</el-button>
              <el-button @click="handleViolationReset">重置</el-button>
            </el-form-item>
          </el-form>

          <el-table :data="violationData" v-loading="violationLoading" border stripe>
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="type" label="类型" width="100">
              <template #default="{ row }">
                <el-tag :type="row.type === 'emoji' ? 'warning' : 'danger'">
                  {{ getViolationTypeName(row.type) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="user_id" label="用户ID" width="100" />
            <el-table-column prop="user_name" label="用户名" width="150" />
            <el-table-column prop="content" label="内容" min-width="200" show-overflow-tooltip />
            <el-table-column prop="reason" label="违规原因" min-width="150" show-overflow-tooltip />
            <el-table-column prop="status" label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="row.status === 'pending' ? 'warning' : 'success'">
                  {{ getStatusName(row.status) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="created_at" label="时间" width="180">
              <template #default="{ row }">
                {{ formatDateTime(row.created_at) }}
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100" fixed="right">
              <template #default="{ row }">
                <el-button type="danger" link @click="handleViolationDelete(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>

          <div class="pagination">
            <el-pagination
              v-model:current-page="violationPagination.page"
              v-model:page-size="violationPagination.pageSize"
              :total="violationPagination.total"
              :page-sizes="[10, 20, 50, 100]"
              layout="total, sizes, prev, pager, next, jumper"
              @size-change="handleViolationSizeChange"
              @current-change="handleViolationPageChange"
            />
          </div>
        </el-tab-pane>

        <!-- 异常操作 -->
        <el-tab-pane label="异常操作" name="abnormal">
          <el-form :inline="true" :model="abnormalSearchForm" class="search-form">
            <el-form-item label="类型">
              <el-select v-model="abnormalSearchForm.type" placeholder="请选择" clearable style="width: 200px">
                <el-option label="高频充值" value="high_frequency_recharge" />
                <el-option label="账户信息不匹配" value="account_mismatch" />
                <el-option label="异常资金操作" value="abnormal_finance" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleAbnormalSearch">查询</el-button>
              <el-button @click="handleAbnormalReset">重置</el-button>
            </el-form-item>
          </el-form>

          <el-table :data="abnormalData" v-loading="abnormalLoading" border stripe>
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="type" label="类型" width="180">
              <template #default="{ row }">
                <el-tag type="danger">{{ getAbnormalTypeName(row.type) }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="user_id" label="用户ID" width="100" />
            <el-table-column prop="user_name" label="用户名" width="150" />
            <el-table-column prop="description" label="描述" min-width="250" show-overflow-tooltip />
            <el-table-column prop="created_at" label="时间" width="180">
              <template #default="{ row }">
                {{ formatDateTime(row.created_at) }}
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100" fixed="right">
              <template #default="{ row }">
                <el-button type="warning" link @click="handleAbnormalBlock(row)">拦截</el-button>
              </template>
            </el-table-column>
          </el-table>

          <div class="pagination">
            <el-pagination
              v-model:current-page="abnormalPagination.page"
              v-model:page-size="abnormalPagination.pageSize"
              :total="abnormalPagination.total"
              :page-sizes="[10, 20, 50, 100]"
              layout="total, sizes, prev, pager, next, jumper"
              @size-change="handleAbnormalSizeChange"
              @current-change="handleAbnormalPageChange"
            />
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'
import {
  getViolations,
  deleteViolation,
  getAbnormalOperations,
  blockAbnormalOperation,
} from '@/api/content'
import type { ViolationInfo, AbnormalOperationInfo, GetViolationsParams } from '@/types/content'

const activeTab = ref('violation')

// 违规内容
const violationLoading = ref(false)
const violationData = ref<ViolationInfo[]>([])
const violationSearchForm = reactive<GetViolationsParams>({
  page: 1,
  page_size: 20,
  type: undefined,
  status: undefined,
})
const violationPagination = reactive({
  page: 1,
  pageSize: 20,
  total: 0,
})

// 异常操作
const abnormalLoading = ref(false)
const abnormalData = ref<AbnormalOperationInfo[]>([])
const abnormalSearchForm = reactive({
  page: 1,
  page_size: 20,
  type: undefined as string | undefined,
})
const abnormalPagination = reactive({
  page: 1,
  pageSize: 20,
  total: 0,
})

// 格式化时间
const formatDateTime = (timestamp: string | { seconds: number }) => {
  if (!timestamp) return '-'

  if (typeof timestamp === 'object' && timestamp !== null && 'seconds' in timestamp) {
    return dayjs.unix(timestamp.seconds).format('YYYY-MM-DD HH:mm:ss')
  }

  // 如果是 ISO 8601 格式
  if (typeof timestamp === 'string') {
    if (timestamp.includes('T') || timestamp.includes(' ')) {
      return dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss')
    }
    // 如果是 Unix 时间戳（秒）
    return dayjs.unix(Number(timestamp)).format('YYYY-MM-DD HH:mm:ss')
  }

  return '-'
}

// 获取违规类型名称
const getViolationTypeName = (type: string) => {
  const typeMap: Record<string, string> = {
    emoji: '表情包',
    message: '消息',
  }
  return typeMap[type] || type
}

// 获取状态名称
const getStatusName = (status: string) => {
  const statusMap: Record<string, string> = {
    pending: '待处理',
    processed: '已处理',
  }
  return statusMap[status] || status
}

// 获取异常类型名称
const getAbnormalTypeName = (type: string) => {
  const typeMap: Record<string, string> = {
    high_frequency_recharge: '高频充值',
    account_mismatch: '账户信息不匹配',
    abnormal_finance: '异常资金操作',
  }
  return typeMap[type] || type
}

// 加载违规内容
const loadViolations = async () => {
  violationLoading.value = true
  try {
    const params: GetViolationsParams = {
      page: violationPagination.page,
      page_size: violationPagination.pageSize,
      type: violationSearchForm.type,
      status: violationSearchForm.status,
    }
    const res = await getViolations(params)
    if (res.code === 200 && res.data) {
      violationData.value = res.data.violations || []
      violationPagination.total = res.data.total || 0
    }
  } catch (error) {
    console.error('加载违规内容失败:', error)
  } finally {
    violationLoading.value = false
  }
}

// 搜索违规内容
const handleViolationSearch = () => {
  violationPagination.page = 1
  loadViolations()
}

// 重置违规内容搜索
const handleViolationReset = () => {
  violationSearchForm.type = undefined
  violationSearchForm.status = undefined
  handleViolationSearch()
}

// 删除违规内容
const handleViolationDelete = (row: ViolationInfo) => {
  ElMessageBox.confirm('确定要删除该违规内容记录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      try {
        await deleteViolation({ id: row.id })
        ElMessage.success('删除成功')
        loadViolations()
      } catch (error) {
        console.error('删除失败:', error)
      }
    })
    .catch(() => {})
}

// 违规内容分页
const handleViolationSizeChange = (val: number) => {
  violationPagination.pageSize = val
  violationPagination.page = 1
  loadViolations()
}

const handleViolationPageChange = (val: number) => {
  violationPagination.page = val
  loadViolations()
}

// 加载异常操作
const loadAbnormalOperations = async () => {
  abnormalLoading.value = true
  try {
    const res = await getAbnormalOperations({
      page: abnormalPagination.page,
      page_size: abnormalPagination.pageSize,
      type: abnormalSearchForm.type,
    })
    if (res.code === 200 && res.data) {
      abnormalData.value = res.data.operations || []
      abnormalPagination.total = res.data.total || 0
    }
  } catch (error) {
    console.error('加载异常操作失败:', error)
  } finally {
    abnormalLoading.value = false
  }
}

// 搜索异常操作
const handleAbnormalSearch = () => {
  abnormalPagination.page = 1
  loadAbnormalOperations()
}

// 重置异常操作搜索
const handleAbnormalReset = () => {
  abnormalSearchForm.type = undefined
  handleAbnormalSearch()
}

// 拦截异常操作
const handleAbnormalBlock = (row: AbnormalOperationInfo) => {
  ElMessageBox.prompt('请输入拦截原因', '拦截异常操作', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '请输入拦截原因',
  })
    .then(async ({ value }) => {
      try {
        await blockAbnormalOperation({ id: row.id, reason: value })
        ElMessage.success('拦截成功')
        loadAbnormalOperations()
      } catch (error) {
        console.error('拦截失败:', error)
      }
    })
    .catch(() => {})
}

// 异常操作分页
const handleAbnormalSizeChange = (val: number) => {
  abnormalPagination.pageSize = val
  abnormalPagination.page = 1
  loadAbnormalOperations()
}

const handleAbnormalPageChange = (val: number) => {
  abnormalPagination.page = val
  loadAbnormalOperations()
}

// Tab 切换
const handleTabChange = (tabName: string) => {
  if (tabName === 'violation') {
    loadViolations()
  } else if (tabName === 'abnormal') {
    loadAbnormalOperations()
  }
}

onMounted(() => {
  loadViolations()
})
</script>

<style scoped lang="scss">
.content-container {
  .search-form {
    margin-bottom: 20px;
  }

  .pagination {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>
