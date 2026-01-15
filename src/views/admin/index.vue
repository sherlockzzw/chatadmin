<template>
  <div class="admin-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>管理员管理</span>
          <el-button 
            type="primary" 
            v-permission="'admin.create'"
            @click="handleCreate"
          >
            新增管理员
          </el-button>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" border stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="用户名" min-width="120" />
        <el-table-column prop="role_name" label="角色" width="120" />
        <el-table-column prop="created_at" label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatTime(row.created_at) }}
          </template>
        </el-table-column>
        <el-table-column prop="updated_at" label="更新时间" width="180">
          <template #default="{ row }">
            {{ formatTime(row.updated_at) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button 
              type="primary" 
              link 
              v-permission="'admin.update'"
              @click="handleEdit(row)"
            >
              编辑
            </el-button>
            <el-button 
              type="danger" 
              link 
              v-permission="'admin.delete'"
              @click="handleDelete(row)"
              :disabled="row.id === 1" 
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

    <!-- 新增/编辑管理员对话框 -->
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px">
      <el-form 
        ref="formRef" 
        :model="form" 
        :rules="rules" 
        label-width="100px"
        v-loading="formLoading"
      >
        <el-form-item label="用户名" prop="name">
          <el-input v-model="form.name" placeholder="请输入用户名" :disabled="!!form.id" />
        </el-form-item>
        
        <el-form-item 
          label="密码" 
          prop="password"
          :rules="!form.id ? [
            { required: true, message: '请输入密码', trigger: 'blur' },
            { min: 8, message: '密码长度不能小于8位', trigger: 'blur' }
          ] : []"
        >
          <el-input 
            v-model="form.password" 
            type="password" 
            :placeholder="form.id ? '留空则不修改密码' : '请输入密码'" 
            show-password 
          />
        </el-form-item>
        
        <el-form-item label="角色" prop="role_id">
          <el-select v-model="form.role_id" placeholder="请选择角色" style="width: 100%">
            <el-option 
              v-for="role in roleOptions" 
              :key="role.id" 
              :label="role.name" 
              :value="role.id" 
            />
          </el-select>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting">
          确认
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick } from 'vue';
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus';
import { getAdmins, createAdmin, updateAdmin, deleteAdmin } from '@/api/admin';
import type { AdminInfo, CreateAdminRequest, UpdateAdminRequest } from '@/types/admin';

const loading = ref(false);
const tableData = ref<AdminInfo[]>([]);

// 分页
const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0,
});

// 角色选项从权限组接口动态加载
import { getPermissionGroups } from '@/api/permission';
const roleOptions = ref<{ id:number; name:string }[]>([]);
const loadRoles = async () => {
  try {
    const res = await getPermissionGroups({ page:1, page_size:1000 });
    if (res.code === 200 && res.data) {
      roleOptions.value = (res.data.groups || []).map(g=>({ id: g.id, name: g.name }));
    }
  } catch(err) {
    console.error('加载角色失败', err);
  }
};

// 格式化时间
const formatTime = (timestamp: number) => {
  if (!timestamp) return '-';
  return new Date(timestamp * 1000).toLocaleString();
};

// 加载管理员列表
const loadAdmins = async () => {
  loading.value = true;
  try {
    const res = await getAdmins({
      page: pagination.page,
      page_size: pagination.pageSize,
    });
    
    if (res.code === 200 && res.data) {
      tableData.value = res.data.admins || [];
      pagination.total = res.data.total || 0;
    }
  } catch (error) {
    console.error('加载管理员列表失败:', error);
    ElMessage.error('加载管理员列表失败');
  } finally {
    loading.value = false;
  }
};

// 分页
const handleSizeChange = (val: number) => {
  pagination.pageSize = val;
  pagination.page = 1;
  loadAdmins();
};

const handlePageChange = (val: number) => {
  pagination.page = val;
  loadAdmins();
};

// 表单相关
const dialogVisible = ref(false);
const dialogTitle = ref('');
const formRef = ref<FormInstance>();
const formLoading = ref(false);
const submitting = ref(false);

const form = reactive<{
  id?: number;
  name: string;
  password: string;
  role_id: number | null;
}>({
  id: undefined,
  name: '',
  password: '',
  role_id: null,
});

const rules: FormRules = {
  name: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' },
  ],
  role_id: [
    { required: true, message: '请选择角色', trigger: 'change' },
  ],
};

// 打开新增对话框
const handleCreate = () => {
  dialogTitle.value = '新增管理员';
  form.id = undefined;
  form.name = '';
  form.password = '';
  form.role_id = null;
  dialogVisible.value = true;
  
  nextTick(() => {
    formRef.value?.clearValidate();
  });
};

// 打开编辑对话框
const handleEdit = (row: AdminInfo) => {
  dialogTitle.value = '编辑管理员';
  form.id = row.id;
  form.name = row.name;
  form.password = '';
  form.role_id = row.role_id;
  dialogVisible.value = true;
  
  nextTick(() => {
    formRef.value?.clearValidate();
  });
};

// 提交表单
const handleSubmit = async () => {
  if (!formRef.value) return;
  
  const valid = await formRef.value.validate();
  if (!valid) return;
  
  submitting.value = true;
  
  try {
    if (form.id) {
      // 更新管理员
      const data: UpdateAdminRequest = {
        id: form.id,
        role_id: form.role_id!,
      };
      
      // 如果密码不为空，才更新密码
      if (form.password) {
        data.password = form.password;
      }
      
      await updateAdmin(data);
      ElMessage.success('更新成功');
    } else {
      // 创建管理员
      const data: CreateAdminRequest = {
        name: form.name,
        password: form.password,
        role_id: form.role_id!,
      };
      
      await createAdmin(data);
      ElMessage.success('创建成功');
    }
    
    dialogVisible.value = false;
    loadAdmins();
  } catch (error) {
    console.error('操作失败:', error);
    ElMessage.error('操作失败');
  } finally {
    submitting.value = false;
  }
};

// 删除管理员
const handleDelete = (row: AdminInfo) => {
  ElMessageBox.confirm(
    `确定要删除管理员【${row.name}】吗？此操作不可恢复！`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  )
    .then(async () => {
      try {
        await deleteAdmin(row.id);
        ElMessage.success('删除成功');
        loadAdmins();
      } catch (error) {
        console.error('删除失败:', error);
        ElMessage.error('删除失败');
      }
    })
    .catch(() => {});
};

// 初始化加载数据
onMounted(() => {
  loadAdmins();
  loadRoles();
});
</script>

<style scoped lang="scss">
.admin-container {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .pagination {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>