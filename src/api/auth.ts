import request from '@/utils/request'
import type { LoginRequest, LoginResponse } from '@/types/user'

/**
 * 登录接口
 * @param data 登录请求数据
 * @returns 登录响应，包含token和用户信息（含权限信息）
 */
export const login = (data: LoginRequest): Promise<LoginResponse> => {
  return request.post('/admin/login', data)
}

/**
 * 退出登录接口
 * @returns 退出登录响应
 */
export const logout = (): Promise<any> => {
  return request.post('/admin/logout')
}

/**
 * 获取当前登录用户信息（含权限信息）
 * @returns 用户信息响应
 */
export const getCurrentUser = (): Promise<{
  code: number
  msg: string
  data: {
    admin: {
      id: number
      name: string
      role_id?: number
      role_name?: string
      permissions?: string[]
    }
  }
}> => {
  return request.get('/admin/current')
}
