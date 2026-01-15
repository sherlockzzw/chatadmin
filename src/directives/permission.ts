/**
 * 权限指令
 * 用于控制元素的显示/隐藏，基于用户权限
 * 
 * 使用方式：
 * v-permission="'admin.create'"  // 单个权限
 * v-permission="['admin.create', 'admin.update']"  // 权限数组（需要其中一个）
 * v-permission.all="['admin.create', 'admin.update']"  // 权限数组（需要所有）
 */

import type { App, DirectiveBinding } from 'vue'
import { hasPermission } from '@/utils/permission'

/**
 * 权限指令处理函数
 * @param el 元素
 * @param binding 指令绑定值
 */
function handlePermission(el: HTMLElement, binding: DirectiveBinding) {
  const { value, modifiers } = binding
  
  // 如果没有传入权限值，默认显示
  if (!value) {
    return
  }
  
  // 检查权限
  const requireAll = modifiers.all || false
  const hasAccess = hasPermission(value, requireAll)
  
  // 如果没有权限，隐藏元素
  if (!hasAccess) {
    el.style.display = 'none'
    // 也可以完全移除元素
    // el.parentNode?.removeChild(el)
  } else {
    el.style.display = ''
  }
}

/**
 * 权限指令定义
 */
const permissionDirective = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    handlePermission(el, binding)
  },
  updated(el: HTMLElement, binding: DirectiveBinding) {
    handlePermission(el, binding)
  },
}

/**
 * 注册权限指令
 * @param app Vue应用实例
 */
export function setupPermissionDirective(app: App) {
  app.directive('permission', permissionDirective)
}

export default permissionDirective
