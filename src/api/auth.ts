import request from '@/utils/request'
import type { LoginRequest, LoginResponse } from '@/types/user'

export const login = (data: LoginRequest): Promise<LoginResponse> => {
  return request.post('/admin/login', data)
}

export const logout = (): Promise<any> => {
  return request.post('/admin/logout')
}

