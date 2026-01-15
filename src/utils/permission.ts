/**
 * 权限工具函数
 * 提供权限检查的通用方法
 */

import { useUserStore } from '@/store/user'

/**
 * 检查用户是否拥有指定权限
 * @param permission 权限标识，可以是单个权限字符串或权限数组
 * @param requireAll 如果permission是数组，true表示需要所有权限，false表示需要其中一个（默认false）
 * @returns 是否有权限
 */
export function hasPermission(
  permission: string | string[],
  requireAll: boolean = false
): boolean {
  const userStore = useUserStore()
  
  // 如果用户信息不存在，返回false
  if (!userStore.userInfo) {
    return false
  }
  
  // 超级管理员（id为1）拥有所有权限
  if (userStore.userInfo.id === 1) {
    return true
  }
  
  // 获取用户权限列表
  const userPermissions = userStore.userInfo.permissions || []
  
  // 如果没有权限列表，返回false
  if (userPermissions.length === 0) {
    return false
  }
  
  // 如果传入的是单个权限字符串
  if (typeof permission === 'string') {
    return userPermissions.includes(permission)
  }
  
  // 如果传入的是权限数组
  if (Array.isArray(permission)) {
    if (permission.length === 0) {
      return true // 空数组表示不需要权限
    }
    
    if (requireAll) {
      // 需要所有权限
      return permission.every(perm => userPermissions.includes(perm))
    } else {
      // 需要其中一个权限
      return permission.some(perm => userPermissions.includes(perm))
    }
  }
  
  return false
}

/**
 * 检查用户是否拥有所有指定权限
 * @param permissions 权限标识数组
 * @returns 是否拥有所有权限
 */
export function hasAllPermissions(permissions: string[]): boolean {
  return hasPermission(permissions, true)
}

/**
 * 检查用户是否拥有任意一个指定权限
 * @param permissions 权限标识数组
 * @returns 是否拥有其中一个权限
 */
export function hasAnyPermission(permissions: string[]): boolean {
  return hasPermission(permissions, false)
}

/**
 * 检查用户是否有权限访问路由
 * @param routePermissions 路由需要的权限（可以是字符串、字符串数组或undefined）
 * @param requireAll 如果routePermissions是数组，true表示需要所有权限，false表示需要其中一个
 * @returns 是否有权限访问
 */
export function canAccessRoute(
  routePermissions?: string | string[] | { requireAll?: boolean; values: string[] },
  requireAll: boolean = false
): boolean {
  // 如果没有权限要求，则允许访问
  if (!routePermissions) {
    return true
  }
  
  // 如果routePermissions是对象格式（支持requireAll配置）
  if (typeof routePermissions === 'object' && !Array.isArray(routePermissions) && 'values' in routePermissions) {
    return hasPermission(routePermissions.values, routePermissions.requireAll ?? false)
  }
  
  // 如果是字符串或数组
  return hasPermission(routePermissions as string | string[], requireAll)
}
