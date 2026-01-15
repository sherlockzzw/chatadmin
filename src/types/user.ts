export interface LoginRequest {
  username: string
  password: string
}

// 后端返回的登录响应结构
// 由于后端返回的是 LoginResponse，会被 JsonSuccess 包装一层
export interface LoginResponse {
  code: number
  msg: string
  data: {
    data: {
      token: string
      admin: {
        id: number
        name: string
        role_id?: number
        role_name?: string
        permissions?: string[]
      }
    }
  }
}

// 用户信息（管理员信息）
export interface UserInfo {
  id: number
  name: string
  phone?: string
  email?: string
  avatar?: string
  role_id?: number
  role_name?: string
  permissions?: string[]
}

export interface UserListParams {
  page: number
  page_size: number
  keyword?: string
  status?: number
}

// 后端返回的用户信息（来自 proto 定义）
export interface UserListItem {
  id: number
  name: string
  phone?: string
  email?: string
  client_ip?: string
  client_port?: string
  login_time?: number
  identity?: string
  heart_time?: number
  logout_time?: number
  device_info?: string
  created_at?: string
  updated_at?: string
  status: number // 状态(0禁用,1启用)
  balance?: number // 余额(单位:分)
}

// 用户列表响应
export interface UserListResponse {
  code: number
  msg: string
  data: {
    data: UserListItem[]
  }
}

// 用户详情响应
export interface UserInfoResponse {
  code: number
  msg: string
  data: {
    message?: string
    user: UserListItem
  }
}

// 创建用户请求
export interface CreateUserRequest {
  name: string
  password: string
  phone?: string
  email?: string
  client_ip?: string
  client_port?: string
  device_info?: string
}

// 更新用户请求
export interface UpdateUserRequest {
  id: number
  name?: string
  phone?: string
  email?: string
  status?: number
}

// 禁用用户请求
export interface DisableUserRequest {
  id: number
  reason?: string
}

