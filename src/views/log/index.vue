<template>
  <div class="log-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>操作日志</span>
        </div>
      </template>
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="操作类型">
          <el-select v-model="searchForm.action_type" placeholder="请选择" clearable style="width: 150px">
            <el-option label="权限组变更" value="permission_update" />
            <el-option label="功能配置" value="config_update" />
            <el-option label="资金操作" value="finance_operation" />
            <el-option label="内容删除" value="content_delete" />
            <el-option label="内容拦截" value="content_block" />
          </el-select>
        </el-form-item>
        <el-form-item label="目标类型">
          <el-select v-model="searchForm.target_type" placeholder="请选择" clearable style="width: 150px">
            <el-option label="权限组" value="permission" />
            <el-option label="配置" value="config" />
            <el-option label="内容" value="content" />
            <el-option label="用户" value="user" />
          </el-select>
        </el-form-item>
        <el-form-item label="时间范围">
          <el-date-picker
            v-model="dateRange"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="X"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
      <el-table :data="tableData" v-loading="loading" border stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="admin_name" label="操作人" width="120" />
        <el-table-column prop="action_type" label="操作类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getActionTypeTagType(row.action_type)">
              {{ getActionTypeName(row.action_type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="操作描述" min-width="200" show-overflow-tooltip />
        <el-table-column prop="target_type" label="目标类型" width="100">
          <template #default="{ row }">
            {{ getTargetTypeName(row.target_type) }}
          </template>
        </el-table-column>
        <el-table-column prop="target_id" label="目标ID" width="100" />
        <el-table-column prop="ip_address" label="IP地址" width="130" />
        <el-table-column prop="created_at" label="操作时间" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.created_at) }}
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.pageSize"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import dayjs from 'dayjs'
import { getLogs } from '@/api/log'
import type { LogInfo, GetLogsParams } from '@/types/log'

const loading = ref(false)
const tableData = ref<LogInfo[]>([])
const dateRange = ref<[string, string] | null>(null)

const searchForm = reactive<GetLogsParams>({
  page: 1,
  page_size: 20,
  action_type: undefined,
  target_type: undefined,
  start_time: undefined,
  end_time: undefined,
})

const pagination = reactive({
  page: 1,
  pageSize: 20,
  total: 0,
})

// 格式化时间
const formatDateTime = (timestamp: any) => {
  if (!timestamp) return '-'

  // gRPC Timestamp 对象 { seconds: 123, nanos?: 0 }
  if (typeof timestamp === 'object' && timestamp.seconds) {
    return dayjs.unix(Number(timestamp.seconds)).format('YYYY-MM-DD HH:mm:ss')
  }

  // 如果是数值
  if (typeof timestamp === 'number') {
    return dayjs.unix(timestamp).format('YYYY-MM-DD HH:mm:ss')
  }

  // 如果是字符串（可能是 ISO 或秒字符串）
  if (typeof timestamp === 'string') {
    if (timestamp.includes('T') || timestamp.includes(' ')) {
      return dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss')
    }
    return dayjs.unix(Number(timestamp)).format('YYYY-MM-DD HH:mm:ss')
  }

  return '-'
}

// 获取操作类型名称
const getActionTypeName = (type: string) => {
  const typeMap: Record<string, string> = {
    permission_update: '权限组变更',
    config_update: '功能配置',
    finance_operation: '资金操作',
    content_delete: '内容删除',
    content_block: '内容拦截',
  }
  return typeMap[type] || type
}

// 获取操作类型标签类型
const getActionTypeTagType = (type: string) => {
  const typeMap: Record<string, string> = {
    permission_update: 'warning',
    config_update: 'info',
    finance_operation: 'success',
    content_delete: 'danger',
    content_block: 'danger',
  }
  return typeMap[type] || ''
}

// 获取目标类型名称
const getTargetTypeName = (type: string) => {
  const typeMap: Record<string, string> = {
    permission: '权限组',
    config: '配置',
    content: '内容',
    user: '用户',
  }
  return typeMap[type] || type
}

// 加载日志
const loadLogs = async () => {
  loading.value = true
  try {
    const params: GetLogsParams = {
      page: pagination.page,
      page_size: pagination.pageSize,
      action_type: searchForm.action_type,
      target_type: searchForm.target_type,
      start_time: searchForm.start_time,
      end_time: searchForm.end_time,
    }
    const res = await getLogs(params)
    if (res.code === 200 && res.data) {
      tableData.value = res.data.logs || []
      pagination.total = res.data.total || 0
    }
  } catch (error) {
    console.error('加载日志失败:', error)
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = () => {
  if (dateRange.value) {
    searchForm.start_time = parseInt(dateRange.value[0])
    searchForm.end_time = parseInt(dateRange.value[1])
  } else {
    searchForm.start_time = undefined
    searchForm.end_time = undefined
  }
  pagination.page = 1
  loadLogs()
}

// 重置
const handleReset = () => {
  searchForm.action_type = undefined
  searchForm.target_type = undefined
  dateRange.value = null
  searchForm.start_time = undefined
  searchForm.end_time = undefined
  handleSearch()
}

// 分页
const handleSizeChange = (val: number) => {
  pagination.pageSize = val
  pagination.page = 1
  loadLogs()
}

const handlePageChange = (val: number) => {
  pagination.page = val
  loadLogs()
}

onMounted(() => {
  loadLogs()
})
</script>

<style scoped lang="scss">
.log-container {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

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
