import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login, logout, getCurrentUser } from '@/api/auth'
import type { LoginRequest, UserInfo } from '@/types/user'

/**
 * 用户Store
 * 管理用户登录状态、用户信息和权限信息
 */
export const useUserStore = defineStore('user', () => {
  const token = ref<string>(localStorage.getItem('token') || '')
  const userInfo = ref<UserInfo | null>(null)

  /**
   * 设置token
   * @param newToken 新的token
   */
  const setToken = (newToken: string) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  /**
   * 设置用户信息（含权限信息）
   * @param info 用户信息
   */
  const setUserInfo = (info: UserInfo) => {
    userInfo.value = info
    // 将权限信息也存储到localStorage，用于页面刷新后恢复
    if (info.permissions) {
      localStorage.setItem('userPermissions', JSON.stringify(info.permissions))
    }
    if (info.role_id) {
      localStorage.setItem('userRoleId', String(info.role_id))
    }
    if (info.role_name) {
      localStorage.setItem('userRoleName', info.role_name)
    }
  }

  /**
   * 登录操作
   * @param data 登录请求数据
   * @returns 是否登录成功
   */
  const loginAction = async (data: LoginRequest) => {
    try {
      const res = await login(data)
      if (res.code === 200 && res.data?.data) {
        const loginData = res.data.data
        if (loginData.token) {
          setToken(loginData.token)
          if (loginData.admin) {
            setUserInfo({
              id: loginData.admin.id,
              name: loginData.admin.name,
              role_id: loginData.admin.role_id,
              role_name: loginData.admin.role_name,
              permissions: loginData.admin.permissions || [],
            })
          }
          return true
        }
      }
      return false
    } catch (error) {
      console.error('登录失败:', error)
      return false
    }
  }

  /**
   * 退出登录操作
   */
  const logoutAction = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('退出登录失败:', error)
    } finally {
      token.value = ''
      userInfo.value = null
      localStorage.removeItem('token')
      localStorage.removeItem('userPermissions')
      localStorage.removeItem('userRoleId')
      localStorage.removeItem('userRoleName')
    }
  }

  /**
   * 获取当前用户信息（含权限信息）
   * 用于页面刷新后重新获取用户权限
   * @returns 是否获取成功
   */
  const loadUserInfo = async (): Promise<boolean> => {
    try {
      const res = await getCurrentUser()
      if (res.code === 200 && res.data?.admin) {
        const admin = res.data.admin
        setUserInfo({
          id: admin.id,
          name: admin.name,
          role_id: admin.role_id,
          role_name: admin.role_name,
          permissions: admin.permissions || [],
        })
        return true
      }
      return false
    } catch (error) {
      console.error('获取用户信息失败:', error)
      return false
    }
  }

  /**
   * 刷新用户权限信息
   * 在权限变更后调用，重新获取最新权限
   * @returns 是否刷新成功
   */
  const refreshPermissions = async (): Promise<boolean> => {
    return await loadUserInfo()
  }

  return {
    token,
    userInfo,
    setToken,
    setUserInfo,
    loginAction,
    logoutAction,
    loadUserInfo,
    refreshPermissions,
  }
})

