<template>
  <div class="permission-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>权限管理</span>
          <div class="actions">
            <el-button 
              type="primary" 
              v-permission="'permission.manage'"
              @click="handleAddGroup"
            >
              新增权限组
            </el-button>
          </div>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" border stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="名称" width="160" />
        <el-table-column prop="description" label="描述" min-width="180" show-overflow-tooltip />
        <el-table-column prop="permissions" label="权限" min-width="220">
          <template #default="{ row }">
            <el-space wrap>
              <el-tag v-for="(perm, idx) in row.permissions" :key="idx" type="info" effect="plain">
                {{ perm }}
              </el-tag>
            </el-space>
          </template>
        </el-table-column>
        <el-table-column prop="user_count" label="用户数" width="100" />
        <el-table-column prop="is_default" label="默认组" width="90">
          <template #default="{ row }">
            <el-tag :type="row.is_default ? 'success' : 'info'">
              {{ row.is_default ? '是' : '否' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="created_at" label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatTime(row.created_at) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button 
              type="primary" 
              link 
              v-permission="'permission.manage'"
              @click="handleEdit(row)"
            >
              编辑
            </el-button>
            <el-button 
              type="danger" 
              link 
              v-permission="'permission.manage'"
              @click="handleDelete(row)" 
              :disabled="row.is_default"
            >
              删除
            </el-button>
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

    <!-- 新增/编辑 权限组 -->
    <el-dialog v-model="groupDialogVisible" :title="groupDialogTitle" width="600px">
      <el-form ref="groupFormRef" :model="groupForm" :rules="groupRules" label-width="100px">
        <el-form-item label="名称" prop="name">
          <el-input v-model="groupForm.name" placeholder="请输入权限组名称" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="groupForm.description" placeholder="请输入描述" />
        </el-form-item>
        <el-form-item label="权限列表" prop="permissions">
          <el-select
            v-model="groupForm.permissions"
            multiple
            filterable
            allow-create
            default-first-option
            placeholder="请输入或选择权限标识"
            style="width: 100%"
          >
            <el-option
              v-for="item in presetPermissions"
              :key="item"
              :label="item"
              :value="item"
            />
          </el-select>
          <div class="tips">可直接输入权限 key，或选择预设权限</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="groupDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="groupSubmitting" @click="handleGroupSubmit">
          确认
        </el-button>
      </template>
    </el-dialog>
  
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import {
  getPermissionGroups,
  createPermissionGroup,
  updatePermissionGroup,
  deletePermissionGroup,
} from '@/api/permission'
import type {
  PermissionGroup,
  GetPermissionGroupsParams,
  CreatePermissionGroupRequest,
  UpdatePermissionGroupRequest,
} from '@/types/permission'
import { getAllPermissions } from '@/constants/permissions'

const loading = ref(false)
const tableData = ref<PermissionGroup[]>([])
const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0,
})

// 使用统一的权限常量
const presetPermissions = getAllPermissions()

// 查询权限组
const loadGroups = async () => {
  loading.value = true
  try {
    const params: GetPermissionGroupsParams = {
      page: pagination.page,
      page_size: pagination.pageSize,
    }
    const res = await getPermissionGroups(params)
    if (res.code === 200 && res.data) {
      tableData.value = res.data.groups || []
      pagination.total = res.data.total || 0
    }
  } catch (error) {
    console.error('加载权限组失败:', error)
  } finally {
    loading.value = false
  }
}

const handleSizeChange = (val: number) => {
  pagination.pageSize = val
  pagination.page = 1
  loadGroups()
}
const handlePageChange = (val: number) => {
  pagination.page = val
  loadGroups()
}

// 格式化时间
const formatTime = (timestamp?: number) => {
  if (!timestamp) return '-'
  return new Date(timestamp * 1000).toLocaleString()
}

// 新增/编辑权限组
const groupDialogVisible = ref(false)
const groupDialogTitle = ref('新增权限组')
const groupSubmitting = ref(false)
const groupFormRef = ref<FormInstance>()
const groupForm = reactive<CreatePermissionGroupRequest & { id?: number }>({
  id: undefined,
  name: '',
  description: '',
  permissions: [],
})

const groupRules: FormRules = {
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }],
  permissions: [{ required: true, message: '请至少添加一个权限', trigger: 'change' }],
}

const handleAddGroup = () => {
  groupDialogTitle.value = '新增权限组'
  Object.assign(groupForm, { id: undefined, name: '', description: '', permissions: [] })
  groupDialogVisible.value = true
}

const handleEdit = (row: PermissionGroup) => {
  groupDialogTitle.value = '编辑权限组'
  Object.assign(groupForm, {
    id: row.id,
    name: row.name,
    description: row.description,
    permissions: [...(row.permissions || [])],
  })
  groupDialogVisible.value = true
}

const handleGroupSubmit = async () => {
  if (!groupFormRef.value) return
  await groupFormRef.value.validate(async (valid) => {
    if (valid) {
      groupSubmitting.value = true
      try {
        if (groupForm.id) {
          const payload: UpdatePermissionGroupRequest = {
            id: groupForm.id,
            name: groupForm.name,
            description: groupForm.description,
            permissions: groupForm.permissions,
          }
          await updatePermissionGroup(payload)
          ElMessage.success('更新成功')
        } else {
          const payload: CreatePermissionGroupRequest = {
            name: groupForm.name,
            description: groupForm.description,
            permissions: groupForm.permissions,
          }
          await createPermissionGroup(payload)
          ElMessage.success('创建成功')
        }
        groupDialogVisible.value = false
        loadGroups()
      } catch (error) {
        console.error('保存失败:', error)
      } finally {
        groupSubmitting.value = false
      }
    }
  })
}

// 删除权限组
const handleDelete = (row: PermissionGroup) => {
  ElMessageBox.confirm(`确认删除权限组【${row.name}】吗？`, '提示', {
    type: 'warning',
  })
    .then(async () => {
      try {
        await deletePermissionGroup(row.id)
        ElMessage.success('删除成功')
        loadGroups()
      } catch (error) {
        console.error('删除失败:', error)
      }
    })
    .catch(() => {})
}


// Tab 初始化
onMounted(() => {
  loadGroups()
})
</script>

<style scoped lang="scss">
.permission-container {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .actions {
    display: flex;
    gap: 8px;
  }
  .pagination {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
  .tips {
    color: #909399;
    font-size: 12px;
    margin-top: 6px;
  }
}
</style>