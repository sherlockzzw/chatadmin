import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login, logout } from '@/api/auth'
import type { LoginRequest, UserInfo } from '@/types/user'

export const useUserStore = defineStore('user', () => {
  const token = ref<string>(localStorage.getItem('token') || '')
  const userInfo = ref<UserInfo | null>(null)

  const setToken = (newToken: string) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  const setUserInfo = (info: UserInfo) => {
    userInfo.value = info
  }

  const loginAction = async (data: LoginRequest) => {
    const res = await login(data)
    if (res.code === 0) {
      setToken(res.data.token)
      setUserInfo(res.data.userInfo)
      return true
    }
    return false
  }

  const logoutAction = async () => {
    await logout()
    token.value = ''
    userInfo.value = null
    localStorage.removeItem('token')
  }

  return {
    token,
    userInfo,
    setToken,
    setUserInfo,
    loginAction,
    logoutAction,
  }
})

