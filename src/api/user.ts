import request from '@/utils/request'
import type {
  UserListParams,
  UserListItem,
  CreateUserRequest,
  UpdateUserRequest,
  DisableUserRequest,
  UserListResponse,
  UserInfoResponse,
} from '@/types/user'

// 获取用户列表
export const getUserList = (params: UserListParams): Promise<UserListResponse> => {
  return request.get('/admin/user/list', { params })
}

// 获取用户详情
export const getUserInfo = (id: number): Promise<UserInfoResponse> => {
  return request.get('/admin/user/info', { params: { id } })
}

// 创建用户
export const createUser = (data: CreateUserRequest): Promise<any> => {
  return request.post('/admin/user/add', data)
}

// 更新用户
export const updateUser = (data: UpdateUserRequest): Promise<any> => {
  return request.put('/admin/user/update', data)
}

// 禁用用户
export const disableUser = (data: DisableUserRequest): Promise<any> => {
  return request.post('/admin/user/disable', data)
}
