<template>
  <div class="finance-container">
    <el-tabs v-model="activeTab">
      <el-tab-pane label="资金流水" name="records">
        <el-card>
          <el-table :data="recordsData" border>
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="type" label="类型" />
            <el-table-column prop="amount" label="金额" />
            <el-table-column prop="status" label="状态" />
            <el-table-column prop="created_at" label="时间" />
          </el-table>
        </el-card>
      </el-tab-pane>
      <el-tab-pane label="充值审核" name="recharge">
        <el-card>
          <el-table :data="rechargeData" border>
            <el-table-column prop="id" label="ID" />
            <el-table-column prop="user" label="用户" />
            <el-table-column prop="amount" label="金额" />
            <el-table-column prop="status" label="状态" />
            <el-table-column label="操作">
              <template #default="{ row }">
                <el-button type="success" link @click="handleApprove(row)">通过</el-button>
                <el-button type="danger" link @click="handleReject(row)">驳回</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-tab-pane>
      <el-tab-pane label="提现审核" name="withdraw">
        <el-card>
          <el-table :data="withdrawData" border>
            <el-table-column prop="id" label="ID" />
            <el-table-column prop="user" label="用户" />
            <el-table-column prop="amount" label="金额" />
            <el-table-column prop="status" label="状态" />
            <el-table-column label="操作">
              <template #default="{ row }">
                <el-button type="success" link @click="handleApprove(row)">通过</el-button>
                <el-button type="danger" link @click="handleReject(row)">驳回</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('records')
const recordsData = ref([])
const rechargeData = ref([])
const withdrawData = ref([])

const handleApprove = (row: any) => {
  ElMessage.info('审核通过功能待实现')
}

const handleReject = (row: any) => {
  ElMessage.info('审核驳回功能待实现')
}
</script>

<style scoped lang="scss">
.finance-container {
  // 样式
}
</style>

