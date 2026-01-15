<template>
  <div class="finance-container">
    <el-tabs v-model="activeTab" @tab-change="handleTabChange">
      <!-- 资金流水 -->
      <el-tab-pane label="资金流水" name="records">
        <el-card>
          <el-form :inline="true" :model="recordsSearchForm" class="search-form">
            <el-form-item label="用户ID">
              <el-input
                v-model.number="recordsSearchForm.user_id"
                placeholder="请输入用户ID"
                clearable
                style="width: 150px"
              />
            </el-form-item>
            <el-form-item label="类型">
              <el-select v-model="recordsSearchForm.type" placeholder="请选择" clearable style="width: 150px">
                <el-option label="充值" value="recharge" />
                <el-option label="提现" value="withdraw" />
                <el-option label="红包发送" value="redpacket_send" />
                <el-option label="红包接收" value="redpacket_receive" />
                <el-option label="转账发送" value="transfer_send" />
                <el-option label="转账接收" value="transfer_receive" />
                <el-option label="手续费" value="fee" />
              </el-select>
            </el-form-item>
            <el-form-item label="时间范围">
              <el-date-picker
                v-model="recordsDateRange"
                type="datetimerange"
                range-separator="至"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                format="YYYY-MM-DD HH:mm:ss"
                value-format="X"
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleRecordsSearch">查询</el-button>
              <el-button @click="handleRecordsReset">重置</el-button>
            </el-form-item>
          </el-form>

          <el-table :data="recordsData" v-loading="recordsLoading" border stripe>
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="user_id" label="用户ID" width="100" />
            <el-table-column prop="type" label="类型" width="120">
              <template #default="{ row }">
                <el-tag :type="getTypeTagType(row.type)">{{ getTypeName(row.type) }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="amount" label="金额" width="120">
              <template #default="{ row }">
                <span :class="getAmountClass(row.type)">
                  {{ getAmountDisplay(row.type, row.amount) }}
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="balance" label="余额" width="120">
              <template #default="{ row }">
                {{ (row.balance / 100).toFixed(2) }} 元
              </template>
            </el-table-column>
            <el-table-column prop="remark" label="备注" min-width="150" show-overflow-tooltip />
            <el-table-column prop="created_at" label="时间" width="180">
              <template #default="{ row }">
                {{ formatDateTime(row.created_at) }}
              </template>
            </el-table-column>
          </el-table>

          <div class="pagination">
            <el-pagination
              v-model:current-page="recordsPagination.page"
              v-model:page-size="recordsPagination.pageSize"
              :total="recordsPagination.total"
              :page-sizes="[10, 20, 50, 100]"
              layout="total, sizes, prev, pager, next, jumper"
              @size-change="handleRecordsSizeChange"
              @current-change="handleRecordsPageChange"
            />
          </div>
        </el-card>
      </el-tab-pane>

      <!-- 充值审核 -->
      <el-tab-pane label="充值审核" name="recharge">
        <el-card>
          <el-table :data="rechargeData" v-loading="rechargeLoading" border stripe>
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="user_id" label="用户ID" width="100" />
            <el-table-column prop="user_name" label="用户名" width="150" />
            <el-table-column prop="amount" label="金额" width="120">
              <template #default="{ row }">
                {{ (row.amount / 100).toFixed(2) }} 元
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="row.status === 'pending' ? 'warning' : row.status === 'approved' ? 'success' : 'danger'">
                  {{ getStatusName(row.status) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="remark" label="备注" min-width="150" show-overflow-tooltip />
            <el-table-column prop="created_at" label="申请时间" width="180">
              <template #default="{ row }">
                {{ formatDateTime(row.created_at) }}
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180" fixed="right">
              <template #default="{ row }">
                <el-button type="success" link @click="handleRechargeApprove(row)">通过</el-button>
                <el-button type="danger" link @click="handleRechargeReject(row)">驳回</el-button>
              </template>
            </el-table-column>
          </el-table>

          <div class="pagination">
            <el-pagination
              v-model:current-page="rechargePagination.page"
              v-model:page-size="rechargePagination.pageSize"
              :total="rechargePagination.total"
              :page-sizes="[10, 20, 50, 100]"
              layout="total, sizes, prev, pager, next, jumper"
              @size-change="handleRechargeSizeChange"
              @current-change="handleRechargePageChange"
            />
          </div>
        </el-card>
      </el-tab-pane>

      <!-- 提现审核 -->
      <el-tab-pane label="提现审核" name="withdraw">
        <el-card>
          <el-table :data="withdrawData" v-loading="withdrawLoading" border stripe>
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="user_id" label="用户ID" width="100" />
            <el-table-column prop="user_name" label="用户名" width="150" />
            <el-table-column prop="amount" label="提现金额" width="120">
              <template #default="{ row }">
                {{ (row.amount / 100).toFixed(2) }} 元
              </template>
            </el-table-column>
            <el-table-column prop="fee" label="手续费" width="100">
              <template #default="{ row }">
                {{ (row.fee / 100).toFixed(2) }} 元
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="row.status === 'pending' ? 'warning' : row.status === 'approved' ? 'success' : 'danger'">
                  {{ getStatusName(row.status) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="created_at" label="申请时间" width="180">
              <template #default="{ row }">
                {{ formatDateTime(row.created_at) }}
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180" fixed="right">
              <template #default="{ row }">
                <el-button type="success" link @click="handleWithdrawApprove(row)">通过</el-button>
                <el-button type="danger" link @click="handleWithdrawReject(row)">驳回</el-button>
              </template>
            </el-table-column>
          </el-table>

          <div class="pagination">
            <el-pagination
              v-model:current-page="withdrawPagination.page"
              v-model:page-size="withdrawPagination.pageSize"
              :total="withdrawPagination.total"
              :page-sizes="[10, 20, 50, 100]"
              layout="total, sizes, prev, pager, next, jumper"
              @size-change="handleWithdrawSizeChange"
              @current-change="handleWithdrawPageChange"
            />
          </div>
        </el-card>
      </el-tab-pane>

      <!-- 资金配置 -->
      <el-tab-pane label="资金配置" name="config">
        <el-card>
          <el-form
            ref="configFormRef"
            :model="configForm"
            :rules="configRules"
            label-width="180px"
            style="max-width: 800px"
          >
            <el-form-item label="充值功能">
              <el-switch v-model="configForm.recharge_enabled" />
            </el-form-item>
            <el-form-item label="提现功能">
              <el-switch v-model="configForm.withdraw_enabled" />
            </el-form-item>
            <el-form-item label="单用户单日充值上限（元）" prop="recharge_daily_limit">
              <el-input-number
                v-model="configForm.recharge_daily_limit"
                :min="0"
                :precision="2"
                style="width: 200px"
              />
            </el-form-item>
            <el-form-item label="单用户单日提现上限（元）" prop="withdraw_daily_limit">
              <el-input-number
                v-model="configForm.withdraw_daily_limit"
                :min="0"
                :precision="2"
                style="width: 200px"
              />
            </el-form-item>
            <el-form-item label="每日提现次数限制" prop="withdraw_daily_count">
              <el-input-number
                v-model="configForm.withdraw_daily_count"
                :min="1"
                :max="10"
                style="width: 200px"
              />
            </el-form-item>
            <el-form-item label="提现手续费率（分）" prop="withdraw_fee_rate">
              <el-input-number
                v-model="configForm.withdraw_fee_rate"
                :min="0"
                :precision="0"
                style="width: 200px"
              />
              <span style="margin-left: 10px; color: #909399">例如：100 表示 1 元</span>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleConfigSubmit" :loading="configLoading">保存配置</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-tab-pane>

      <!-- 调整余额 -->
      <el-tab-pane label="调整余额" name="adjust">
        <el-card>
          <el-form
            ref="adjustFormRef"
            :model="adjustForm"
            :rules="adjustRules"
            label-width="120px"
            style="max-width: 600px"
          >
            <el-form-item label="用户ID" prop="user_id">
              <el-input-number v-model="adjustForm.user_id" :min="1" style="width: 200px" />
            </el-form-item>
            <el-form-item label="调整金额（元）" prop="amount">
              <el-input-number
                v-model="adjustForm.amount"
                :precision="2"
                :step="0.01"
                style="width: 200px"
              />
              <span style="margin-left: 10px; color: #909399">正数为增加，负数为减少</span>
            </el-form-item>
            <el-form-item label="调整原因" prop="reason">
              <el-input
                v-model="adjustForm.reason"
                type="textarea"
                :rows="4"
                placeholder="请输入调整原因"
                maxlength="200"
                show-word-limit
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleAdjustSubmit" :loading="adjustLoading">确认调整</el-button>
              <el-button @click="handleAdjustReset">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import dayjs from 'dayjs'
import {
  getFinanceRecords,
  getPendingRecharges,
  getPendingWithdraws,
  auditRecharge,
  auditWithdraw,
  adjustBalance,
  getFinanceConfig,
  updateFinanceConfig,
} from '@/api/finance'
import type {
  FinanceRecord,
  RechargeInfo,
  WithdrawInfo,
  FinanceConfig,
  GetFinanceRecordsParams,
} from '@/types/finance'

const activeTab = ref('records')
const configFormRef = ref<FormInstance>()
const adjustFormRef = ref<FormInstance>()

// 资金流水
const recordsLoading = ref(false)
const recordsData = ref<FinanceRecord[]>([])
const recordsSearchForm = reactive<GetFinanceRecordsParams>({
  page: 1,
  page_size: 20,
  user_id: undefined,
  type: undefined,
  start_time: undefined,
  end_time: undefined,
})
const recordsDateRange = ref<[string, string] | null>(null)
const recordsPagination = reactive({
  page: 1,
  pageSize: 20,
  total: 0,
})

// 充值审核
const rechargeLoading = ref(false)
const rechargeData = ref<RechargeInfo[]>([])
const rechargePagination = reactive({
  page: 1,
  pageSize: 20,
  total: 0,
})

// 提现审核
const withdrawLoading = ref(false)
const withdrawData = ref<WithdrawInfo[]>([])
const withdrawPagination = reactive({
  page: 1,
  pageSize: 20,
  total: 0,
})

// 资金配置
const configLoading = ref(false)
const configForm = reactive<FinanceConfig & { recharge_daily_limit: number; withdraw_daily_limit: number }>({
  recharge_enabled: false,
  withdraw_enabled: false,
  recharge_daily_limit: 0, // 转换为元
  withdraw_daily_limit: 0, // 转换为元
  withdraw_daily_count: 3,
  withdraw_fee_rate: 0,
})

const configRules: FormRules = {
  recharge_daily_limit: [{ required: true, message: '请输入充值上限', trigger: 'blur' }],
  withdraw_daily_limit: [{ required: true, message: '请输入提现上限', trigger: 'blur' }],
  withdraw_daily_count: [{ required: true, message: '请输入提现次数限制', trigger: 'blur' }],
  withdraw_fee_rate: [{ required: true, message: '请输入手续费率', trigger: 'blur' }],
}

// 调整余额
const adjustLoading = ref(false)
const adjustForm = reactive({
  user_id: undefined as number | undefined,
  amount: undefined as number | undefined,
  reason: '',
})

const adjustRules: FormRules = {
  user_id: [{ required: true, message: '请输入用户ID', trigger: 'blur' }],
  amount: [{ required: true, message: '请输入调整金额', trigger: 'blur' }],
  reason: [{ required: true, message: '请输入调整原因', trigger: 'blur' }],
}

// 格式化时间
const formatDateTime = (timestamp: any) => {
  if (!timestamp) return '-'

  // Firestore/Protobuf 风格：{ seconds, nanos }
  if (typeof timestamp === 'object' && timestamp !== null) {
    const seconds = Number((timestamp as any).seconds)
    if (!Number.isNaN(seconds) && seconds > 0) {
      return dayjs.unix(seconds).format('YYYY-MM-DD HH:mm:ss')
    }
    return '-'
  }

  // 字符串：ISO 8601 或者 Unix 时间戳（秒）
  if (typeof timestamp === 'string') {
    if (timestamp.includes('T') || timestamp.includes(' ')) {
      return dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss')
    }
    return dayjs.unix(Number(timestamp)).format('YYYY-MM-DD HH:mm:ss')
  }

  // 数字：Unix 时间戳（秒）
  if (typeof timestamp === 'number') {
    return dayjs.unix(timestamp).format('YYYY-MM-DD HH:mm:ss')
  }

  return '-'
}

// 获取类型名称
const getTypeName = (type: string) => {
  const typeMap: Record<string, string> = {
    recharge: '充值',
    withdraw: '提现',
    redpacket_send: '红包发送',
    redpacket_receive: '红包接收',
    transfer_send: '转账发送',
    transfer_receive: '转账接收',
    fee: '手续费',
  }
  return typeMap[type] || type
}

// 获取类型标签类型
const getTypeTagType = (type: string) => {
  const typeMap: Record<string, string> = {
    recharge: 'success',
    withdraw: 'warning',
    redpacket_send: 'danger',
    redpacket_receive: 'success',
    transfer_send: 'info',
    transfer_receive: 'success',
    fee: 'info',
  }
  return typeMap[type] || ''
}

// 获取金额显示
const getAmountDisplay = (type: string, amount: number) => {
  const absAmount = Math.abs(amount) / 100
  const sign = ['recharge', 'redpacket_receive', 'transfer_receive'].includes(type) ? '+' : '-'
  return `${sign}${absAmount.toFixed(2)} 元`
}

// 获取金额样式类
const getAmountClass = (type: string) => {
  return ['recharge', 'redpacket_receive', 'transfer_receive'].includes(type)
    ? 'text-success'
    : 'text-danger'
}

// 获取状态名称
const getStatusName = (status: string) => {
  const statusMap: Record<string, string> = {
    pending: '待审核',
    approved: '已通过',
    rejected: '已驳回',
  }
  return statusMap[status] || status
}

// 加载资金流水
const loadRecords = async () => {
  recordsLoading.value = true
  try {
    const params: GetFinanceRecordsParams = {
      page: recordsPagination.page,
      page_size: recordsPagination.pageSize,
      user_id: recordsSearchForm.user_id,
      type: recordsSearchForm.type,
      start_time: recordsSearchForm.start_time,
      end_time: recordsSearchForm.end_time,
    }
    const res = await getFinanceRecords(params)
    if (res.code === 200 && res.data) {
      recordsData.value = res.data.records || []
      recordsPagination.total = res.data.total || 0
    }
  } catch (error) {
    console.error('加载资金流水失败:', error)
  } finally {
    recordsLoading.value = false
  }
}

// 搜索资金流水
const handleRecordsSearch = () => {
  if (recordsDateRange.value) {
    recordsSearchForm.start_time = parseInt(recordsDateRange.value[0])
    recordsSearchForm.end_time = parseInt(recordsDateRange.value[1])
  } else {
    recordsSearchForm.start_time = undefined
    recordsSearchForm.end_time = undefined
  }
  recordsPagination.page = 1
  loadRecords()
}

// 重置资金流水搜索
const handleRecordsReset = () => {
  recordsSearchForm.user_id = undefined
  recordsSearchForm.type = undefined
  recordsDateRange.value = null
  recordsSearchForm.start_time = undefined
  recordsSearchForm.end_time = undefined
  handleRecordsSearch()
}

// 资金流水分页
const handleRecordsSizeChange = (val: number) => {
  recordsPagination.pageSize = val
  recordsPagination.page = 1
  loadRecords()
}

const handleRecordsPageChange = (val: number) => {
  recordsPagination.page = val
  loadRecords()
}

// 加载充值审核
const loadRecharges = async () => {
  rechargeLoading.value = true
  try {
    const res = await getPendingRecharges({
      page: rechargePagination.page,
      page_size: rechargePagination.pageSize,
    })
    if (res.code === 200 && res.data) {
      rechargeData.value = res.data.recharges || []
      rechargePagination.total = res.data.total || 0
    }
  } catch (error) {
    console.error('加载充值审核失败:', error)
  } finally {
    rechargeLoading.value = false
  }
}

// 充值审核通过
const handleRechargeApprove = (row: RechargeInfo) => {
  ElMessageBox.confirm('确定要通过该充值申请吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      try {
        rechargeLoading.value = true
        const res = await auditRecharge({ id: row.id, action: 'approve' })
        if (res.code === 200) {
          ElMessage.success('审核通过')
          loadRecharges()
        } else {
          ElMessage.error(res.msg || '审核失败')
        }
      } catch (error) {
        console.error('审核失败:', error)
        ElMessage.error('审核失败')
      } finally {
        rechargeLoading.value = false
      }
    })
    .catch(() => {})
}

// 充值审核驳回
const handleRechargeReject = (row: RechargeInfo) => {
  ElMessageBox.prompt('请输入驳回原因', '驳回充值申请', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '请输入驳回原因',
  })
    .then(async ({ value }) => {
      try {
        rechargeLoading.value = true
        const res = await auditRecharge({ id: row.id, action: 'reject', note: value })
        if (res.code === 200) {
          ElMessage.success('已驳回')
          loadRecharges()
        } else {
          ElMessage.error(res.msg || '审核失败')
        }
      } catch (error) {
        console.error('审核失败:', error)
        ElMessage.error('审核失败')
      } finally {
        rechargeLoading.value = false
      }
    })
    .catch(() => {})
}

// 充值分页
const handleRechargeSizeChange = (val: number) => {
  rechargePagination.pageSize = val
  rechargePagination.page = 1
  loadRecharges()
}

const handleRechargePageChange = (val: number) => {
  rechargePagination.page = val
  loadRecharges()
}

// 加载提现审核
const loadWithdraws = async () => {
  withdrawLoading.value = true
  try {
    const res = await getPendingWithdraws({
      page: withdrawPagination.page,
      page_size: withdrawPagination.pageSize,
    })
    if (res.code === 200 && res.data) {
      withdrawData.value = res.data.withdraws || []
      withdrawPagination.total = res.data.total || 0
    }
  } catch (error) {
    console.error('加载提现审核失败:', error)
  } finally {
    withdrawLoading.value = false
  }
}

// 提现审核通过
const handleWithdrawApprove = (row: WithdrawInfo) => {
  ElMessageBox.confirm('确定要通过该提现申请吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      try {
        await auditWithdraw({ id: row.id, action: 'approve' })
        ElMessage.success('审核通过')
        loadWithdraws()
      } catch (error) {
        console.error('审核失败:', error)
      }
    })
    .catch(() => {})
}

// 提现审核驳回
const handleWithdrawReject = (row: WithdrawInfo) => {
  ElMessageBox.prompt('请输入驳回原因', '驳回提现申请', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '请输入驳回原因',
  })
    .then(async ({ value }) => {
      try {
        await auditWithdraw({ id: row.id, action: 'reject', note: value })
        ElMessage.success('已驳回')
        loadWithdraws()
      } catch (error) {
        console.error('审核失败:', error)
      }
    })
    .catch(() => {})
}

// 提现分页
const handleWithdrawSizeChange = (val: number) => {
  withdrawPagination.pageSize = val
  withdrawPagination.page = 1
  loadWithdraws()
}

const handleWithdrawPageChange = (val: number) => {
  withdrawPagination.page = val
  loadWithdraws()
}

// 加载资金配置
const loadConfig = async () => {
  try {
    const res = await getFinanceConfig()
    if (res.code === 200 && res.data) {
      Object.assign(configForm, {
        recharge_enabled: res.data.recharge_enabled,
        withdraw_enabled: res.data.withdraw_enabled,
        recharge_daily_limit: res.data.recharge_daily_limit / 100, // 转换为元
        withdraw_daily_limit: res.data.withdraw_daily_limit / 100, // 转换为元
        withdraw_daily_count: res.data.withdraw_daily_count,
        withdraw_fee_rate: res.data.withdraw_fee_rate,
      })
    }
  } catch (error) {
    console.error('加载资金配置失败:', error)
  }
}

// 保存资金配置
const handleConfigSubmit = async () => {
  if (!configFormRef.value) return
  await configFormRef.value.validate(async (valid) => {
    if (valid) {
      configLoading.value = true
      try {
        await updateFinanceConfig({
          recharge_enabled: configForm.recharge_enabled,
          withdraw_enabled: configForm.withdraw_enabled,
          recharge_daily_limit: Math.round(configForm.recharge_daily_limit * 100), // 转换为分
          withdraw_daily_limit: Math.round(configForm.withdraw_daily_limit * 100), // 转换为分
          withdraw_daily_count: configForm.withdraw_daily_count,
          withdraw_fee_rate: configForm.withdraw_fee_rate,
        })
        ElMessage.success('保存成功')
      } catch (error) {
        console.error('保存配置失败:', error)
      } finally {
        configLoading.value = false
      }
    }
  })
}

// 调整余额提交
const handleAdjustSubmit = async () => {
  if (!adjustFormRef.value) return
  await adjustFormRef.value.validate(async (valid) => {
    if (valid && adjustForm.user_id && adjustForm.amount !== undefined) {
      adjustLoading.value = true
      try {
        await adjustBalance({
          user_id: adjustForm.user_id,
          amount: Math.round(adjustForm.amount * 100), // 转换为分
          reason: adjustForm.reason,
        })
        ElMessage.success('调整成功')
        handleAdjustReset()
      } catch (error) {
        console.error('调整失败:', error)
      } finally {
        adjustLoading.value = false
      }
    }
  })
}

// 重置调整表单
const handleAdjustReset = () => {
  adjustFormRef.value?.resetFields()
  Object.assign(adjustForm, {
    user_id: undefined,
    amount: undefined,
    reason: '',
  })
}

// Tab 切换
const handleTabChange = (tabName: string) => {
  if (tabName === 'records') {
    loadRecords()
  } else if (tabName === 'recharge') {
    loadRecharges()
  } else if (tabName === 'withdraw') {
    loadWithdraws()
  } else if (tabName === 'config') {
    loadConfig()
  }
}

onMounted(() => {
  loadRecords()
})
</script>

<style scoped lang="scss">
.finance-container {
  .search-form {
    margin-bottom: 20px;
  }

  .pagination {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }

  .text-success {
    color: #67c23a;
  }

  .text-danger {
    color: #f56c6c;
  }
}
</style>
