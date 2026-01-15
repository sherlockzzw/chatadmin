/**
 * 权限常量定义文件
 * 统一管理所有权限标识，避免硬编码字符串
 * 
 * 权限命名规范：
 * - 使用点号分隔，格式：模块.操作
 * - 模块名使用小写，操作名使用小写
 * - 例如：admin.view, admin.create, admin.update, admin.delete
 */

/**
 * 管理员管理权限
 */
export const PERMISSIONS = {
  // 管理员管理
  ADMIN_VIEW: 'admin.view',           // 查看管理员列表
  ADMIN_CREATE: 'admin.create',       // 创建管理员
  ADMIN_UPDATE: 'admin.update',       // 更新管理员
  ADMIN_DELETE: 'admin.delete',       // 删除管理员
  
  // 权限管理
  PERMISSION_VIEW: 'permission.view',         // 查看权限组列表
  PERMISSION_MANAGE: 'permission.manage',     // 管理权限组（创建、编辑、删除）
  
  // 用户管理
  USER_VIEW: 'user.view',             // 查看用户列表
  USER_CREATE: 'user.create',         // 创建用户
  USER_UPDATE: 'user.update',         // 更新用户
  USER_DELETE: 'user.delete',         // 删除用户
  USER_DISABLE: 'user.disable',       // 禁用/启用用户
  
  // 资金管理
  FINANCE_VIEW: 'finance.view',       // 查看资金记录
  FINANCE_RECHARGE: 'finance.recharge', // 充值操作
  FINANCE_WITHDRAW: 'finance.withdraw', // 提现操作
  
  // 功能配置
  CONFIG_VIEW: 'config.view',         // 查看配置
  CONFIG_UPDATE: 'config.update',     // 更新配置
  
  // 内容安全
  CONTENT_VIEW: 'content.view',       // 查看内容
  CONTENT_DELETE: 'content.delete',   // 删除内容
  CONTENT_BLOCK: 'content.block',     // 封禁内容
  
  // 数据统计
  STATISTICS_VIEW: 'statistics.view', // 查看统计数据
  
  // 操作日志
  LOG_VIEW: 'log.view',               // 查看操作日志
  
  // 仪表盘
  DASHBOARD_VIEW: 'dashboard.view',   // 查看仪表盘
} as const

/**
 * 权限说明映射
 * 用于在UI中显示权限的中文说明
 */
export const PERMISSION_LABELS: Record<string, string> = {
  [PERMISSIONS.ADMIN_VIEW]: '查看管理员',
  [PERMISSIONS.ADMIN_CREATE]: '创建管理员',
  [PERMISSIONS.ADMIN_UPDATE]: '更新管理员',
  [PERMISSIONS.ADMIN_DELETE]: '删除管理员',
  [PERMISSIONS.PERMISSION_VIEW]: '查看权限组',
  [PERMISSIONS.PERMISSION_MANAGE]: '管理权限组',
  [PERMISSIONS.USER_VIEW]: '查看用户',
  [PERMISSIONS.USER_CREATE]: '创建用户',
  [PERMISSIONS.USER_UPDATE]: '更新用户',
  [PERMISSIONS.USER_DELETE]: '删除用户',
  [PERMISSIONS.USER_DISABLE]: '禁用/启用用户',
  [PERMISSIONS.FINANCE_VIEW]: '查看资金记录',
  [PERMISSIONS.FINANCE_RECHARGE]: '充值操作',
  [PERMISSIONS.FINANCE_WITHDRAW]: '提现操作',
  [PERMISSIONS.CONFIG_VIEW]: '查看配置',
  [PERMISSIONS.CONFIG_UPDATE]: '更新配置',
  [PERMISSIONS.CONTENT_VIEW]: '查看内容',
  [PERMISSIONS.CONTENT_DELETE]: '删除内容',
  [PERMISSIONS.CONTENT_BLOCK]: '封禁内容',
  [PERMISSIONS.STATISTICS_VIEW]: '查看统计数据',
  [PERMISSIONS.LOG_VIEW]: '查看操作日志',
  [PERMISSIONS.DASHBOARD_VIEW]: '查看仪表盘',
}

/**
 * 获取权限的中文标签
 * @param permission 权限标识
 * @returns 权限的中文说明
 */
export function getPermissionLabel(permission: string): string {
  return PERMISSION_LABELS[permission] || permission
}

/**
 * 获取所有权限标识列表
 * @returns 权限标识数组
 */
export function getAllPermissions(): string[] {
  return Object.values(PERMISSIONS)
}
