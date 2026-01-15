<template>
  <el-container class="layout-container">
    <el-aside :width="isCollapse ? '64px' : '200px'" class="sidebar-container">
      <div class="logo">
        <img v-if="!isCollapse" src="/src/assets/logo.png" />
        <span v-if="!isCollapse">管理后台</span>
      </div>
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        :collapse-transition="false"
        router
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409eff"
      >
        <el-menu-item 
          v-if="canAccessMenu('/dashboard')"
          index="/dashboard"
        >
          <el-icon><DataBoard /></el-icon>
          <template #title>仪表盘</template>
        </el-menu-item>
        <el-menu-item 
          v-if="canAccessMenu('/user')"
          index="/user"
        >
          <el-icon><User /></el-icon>
          <template #title>用户管理</template>
        </el-menu-item>
        <el-menu-item 
          v-if="canAccessMenu('/permission')"
          index="/permission"
        >
          <el-icon><Lock /></el-icon>
          <template #title>权限管理</template>
        </el-menu-item>
        <el-menu-item 
          v-if="canAccessMenu('/finance')"
          index="/finance"
        >
          <el-icon><Wallet /></el-icon>
          <template #title>资金管理</template>
        </el-menu-item>
        <el-menu-item 
          v-if="canAccessMenu('/config')"
          index="/config"
        >
          <el-icon><Setting /></el-icon>
          <template #title>功能配置</template>
        </el-menu-item>
        <el-menu-item 
          v-if="canAccessMenu('/content')"
          index="/content"
        >
          <el-icon><Warning /></el-icon>
          <template #title>内容安全</template>
        </el-menu-item>
        <el-menu-item 
          v-if="canAccessMenu('/statistics')"
          index="/statistics"
        >
          <el-icon><DataLine /></el-icon>
          <template #title>数据统计</template>
        </el-menu-item>
        <el-menu-item 
          v-if="canAccessMenu('/log')"
          index="/log"
        >
          <el-icon><Document /></el-icon>
          <template #title>操作日志</template>
        </el-menu-item>
        <el-menu-item 
          v-if="canAccessMenu('/admin')"
          index="/admin"
        >
          <el-icon><UserFilled /></el-icon>
          <template #title>管理员管理</template>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="header-container">
        <div class="header-left">
          <el-icon class="collapse-icon" @click="toggleCollapse">
            <Expand v-if="isCollapse" />
            <Fold v-else />
          </el-icon>
        </div>
        <div class="header-right">
          <el-dropdown @command="handleCommand">
            <span class="user-info">
              <el-avatar :size="32" :src="userStore.userInfo?.avatar" />
              <span class="username">{{ userStore.userInfo?.name || '管理员' }}</span>
              <el-icon><ArrowDown /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      <el-main class="main-container">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import router from '@/router'
import { useUserStore } from '@/store/user'
import { canAccessRoute } from '@/utils/permission'
import {
  DataBoard,
  User,
  Lock,
  Wallet,
  Setting,
  Warning,
  DataLine,
  Document,
  UserFilled,
  Expand,
  Fold,
  ArrowDown,
} from '@element-plus/icons-vue'

const route = useRoute()
const routerInstance = useRouter()
const userStore = useUserStore()

const isCollapse = ref(false)

const activeMenu = computed(() => route.path)

/**
 * 检查是否可以访问指定菜单
 * @param path 菜单路径
 * @returns 是否可以访问
 */
const canAccessMenu = (path: string): boolean => {
  // 查找路由配置
  const matchedRoute = router.getRoutes().find(r => r.path === path)
  if (!matchedRoute) {
    return false
  }
  
  // 检查路由权限
  const permissions = matchedRoute.meta?.permissions
  if (!permissions) {
    return true // 没有权限要求，默认允许访问
  }
  
  return canAccessRoute(permissions as string | string[])
}

const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value
}

const handleCommand = async (command: string) => {
  if (command === 'logout') {
    await userStore.logoutAction()
    routerInstance.push('/login')
  }
}
</script>

<style scoped lang="scss">
.layout-container {
  height: 100vh;
}

.sidebar-container {
  background-color: #304156;
  transition: width 0.3s;

  .logo {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 18px;
    font-weight: bold;

    img {
      width: 32px;
      height: 32px;
      margin-right: 8px;
    }
  }

  .el-menu {
    border-right: none;
  }
}

.header-container {
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;

  .header-left {
    .collapse-icon {
      font-size: 20px;
      cursor: pointer;
      color: #606266;

      &:hover {
        color: #409eff;
      }
    }
  }

  .header-right {
    .user-info {
      display: flex;
      align-items: center;
      cursor: pointer;

      .username {
        margin: 0 8px;
        font-size: 14px;
      }
    }
  }
}

.main-container {
  background-color: #f0f2f5;
  padding: 20px;
}
</style>

