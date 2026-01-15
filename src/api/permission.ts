import request from '@/utils/request'
import type {
  GetPermissionGroupsParams,
  PermissionGroupsResponse,
  CreatePermissionGroupRequest,
  CreatePermissionGroupResponse,
  UpdatePermissionGroupRequest,
  UpdatePermissionGroupResponse,
  DeletePermissionGroupResponse,
  AssignUserToGroupRequest,
  ToggleFeatureRequest,
  CommonResponse,
} from '@/types/permission'

// 获取权限组列表
export const getPermissionGroups = (
  params: GetPermissionGroupsParams
): Promise<PermissionGroupsResponse> => {
  return request.get('/admin/permission/groups', { params })
}

// 创建权限组
export const createPermissionGroup = (
  data: CreatePermissionGroupRequest
): Promise<CreatePermissionGroupResponse> => {
  return request.post('/admin/permission/group', data)
}

// 更新权限组
export const updatePermissionGroup = (
  data: UpdatePermissionGroupRequest
): Promise<UpdatePermissionGroupResponse> => {
  // 接口需要 path param id，但后端使用 PUT /admin/permission/group/{id}
  // 这里直接传递 data，路径中带 id
  return request.put(`/admin/permission/group/${data.id}`, data)
}

// 删除权限组
export const deletePermissionGroup = (id: number): Promise<DeletePermissionGroupResponse> => {
  return request.delete(`/admin/permission/group/${id}`)
}

// 分配用户到权限组
export const assignUserToGroup = (data: AssignUserToGroupRequest): Promise<CommonResponse> => {
  return request.post('/admin/permission/assign', data)
}

// 功能开关
export const toggleFeature = (data: ToggleFeatureRequest): Promise<CommonResponse> => {
  return request.post('/admin/permission/feature/toggle', data)
}
