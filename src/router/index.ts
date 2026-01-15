import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useUserStore } from '@/store/user'
import { canAccessRoute } from '@/utils/permission'
import { PERMISSIONS } from '@/constants/permissions'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

NProgress.configure({ showSpinner: false })

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录', requiresAuth: false },
  },
  {
    path: '/403',
    name: 'Forbidden',
    component: () => import('@/views/403/index.vue'),
    meta: { title: '无权限访问', requiresAuth: false },
  },
  {
    path: '/',
    component: () => import('@/components/Layout/index.vue'),
    redirect: '/dashboard',
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { 
          title: '仪表盘', 
          icon: 'el-icon-data-board',
          permissions: PERMISSIONS.DASHBOARD_VIEW,
        },
      },
      {
        path: 'user',
        name: 'User',
        component: () => import('@/views/user/index.vue'),
        meta: { 
          title: '用户管理', 
          icon: 'el-icon-user',
          permissions: PERMISSIONS.USER_VIEW,
        },
      },
      {
        path: 'permission',
        name: 'Permission',
        component: () => import('@/views/permission/index.vue'),
        meta: { 
          title: '权限管理', 
          icon: 'el-icon-lock',
          permissions: PERMISSIONS.PERMISSION_VIEW,
        },
      },
      {
        path: 'finance',
        name: 'Finance',
        component: () => import('@/views/finance/index.vue'),
        meta: { 
          title: '资金管理', 
          icon: 'el-icon-wallet',
          permissions: PERMISSIONS.FINANCE_VIEW,
        },
      },
      {
        path: 'config',
        name: 'Config',
        component: () => import('@/views/config/index.vue'),
        meta: { 
          title: '功能配置', 
          icon: 'el-icon-setting',
          permissions: PERMISSIONS.CONFIG_VIEW,
        },
      },
      {
        path: 'content',
        name: 'Content',
        component: () => import('@/views/content/index.vue'),
        meta: { 
          title: '内容安全', 
          icon: 'el-icon-warning',
          permissions: PERMISSIONS.CONTENT_VIEW,
        },
      },
      {
        path: 'statistics',
        name: 'Statistics',
        component: () => import('@/views/statistics/index.vue'),
        meta: { 
          title: '数据统计', 
          icon: 'el-icon-data-line',
          permissions: PERMISSIONS.STATISTICS_VIEW,
        },
      },
      {
        path: 'log',
        name: 'Log',
        component: () => import('@/views/log/index.vue'),
        meta: { 
          title: '操作日志', 
          icon: 'el-icon-document',
          permissions: PERMISSIONS.LOG_VIEW,
        },
      },
      {
        path: 'admin',
        name: 'Admin',
        component: () => import('@/views/admin/index.vue'),
        meta: { 
          title: '管理员管理', 
          icon: 'el-icon-user-solid',
          permissions: PERMISSIONS.ADMIN_VIEW,
        },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 路由守卫
router.beforeEach(async (to, from, next) => {
  NProgress.start()

  const userStore = useUserStore()
  const requiresAuth = to.meta.requiresAuth !== false

  // 检查是否需要登录
  if (requiresAuth && !userStore.token) {
    next({ path: '/login', query: { redirect: to.fullPath } })
    NProgress.done()
    return
  }

  // 如果已登录但用户信息不存在，尝试加载用户信息
  if (requiresAuth && userStore.token && !userStore.userInfo) {
    const success = await userStore.loadUserInfo()
    if (!success) {
      // 如果加载失败，可能是token过期，跳转到登录页
      next({ path: '/login', query: { redirect: to.fullPath } })
      NProgress.done()
      return
    }
  }

  // 检查路由权限
  if (requiresAuth && to.meta.permissions) {
    const hasAccess = canAccessRoute(to.meta.permissions as string | string[])
    if (!hasAccess) {
      // 无权限访问，跳转到403页面
      next({ path: '/403', query: { from: to.fullPath } })
      NProgress.done()
      return
    }
  }

  next()
})

router.afterEach((to) => {
  NProgress.done()
  document.title = `${to.meta.title || '管理后台'} - ${import.meta.env.VITE_APP_TITLE}`
})

export default router

