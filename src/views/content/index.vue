<template>
  <div class="content-container">
    <el-card>
      <template #header>
        <span>内容安全</span>
      </template>
      <el-tabs v-model="activeTab">
        <el-tab-pane label="违规内容" name="violation">
          <el-table :data="violationData" border>
            <el-table-column prop="id" label="ID" />
            <el-table-column prop="type" label="类型" />
            <el-table-column prop="content" label="内容" />
            <el-table-column prop="user" label="用户" />
            <el-table-column prop="created_at" label="时间" />
            <el-table-column label="操作">
              <template #default="{ row }">
                <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="异常操作" name="abnormal">
          <el-table :data="abnormalData" border>
            <el-table-column prop="id" label="ID" />
            <el-table-column prop="type" label="类型" />
            <el-table-column prop="description" label="描述" />
            <el-table-column prop="user" label="用户" />
            <el-table-column prop="created_at" label="时间" />
            <el-table-column label="操作">
              <template #default="{ row }">
                <el-button type="warning" link @click="handleBlock(row)">拦截</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('violation')
const violationData = ref([])
const abnormalData = ref([])

const handleDelete = (row: any) => {
  ElMessage.info('删除功能待实现')
}

const handleBlock = (row: any) => {
  ElMessage.info('拦截功能待实现')
}
</script>

<style scoped lang="scss">
.content-container {
  // 样式
}
</style>

