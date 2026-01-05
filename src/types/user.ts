export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  code: number
  message: string
  data: {
    token: string
    userInfo: UserInfo
  }
}

export interface UserInfo {
  id: number
  name: string
  phone?: string
  email?: string
  avatar?: string
  role?: string
  permissions?: string[]
}

export interface UserListParams {
  page: number
  page_size: number
  keyword?: string
  status?: number
}

export interface UserListItem {
  id: number
  name: string
  phone?: string
  email?: string
  avatar?: string
  status: number
  created_at: string
  updated_at: string
}

