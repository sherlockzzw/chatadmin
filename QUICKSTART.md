# 管理后台快速启动指南

## 一、环境要求

- Node.js >= 16.0.0
- npm >= 7.0.0 或 yarn >= 1.22.0

## 二、安装步骤

### 1. 进入项目目录
```bash
cd admin
```

### 2. 安装依赖
```bash
npm install
# 或
yarn install
```

### 3. 配置环境变量
复制 `.env.development` 文件并根据实际情况修改：
```env
VITE_API_BASE_URL=http://localhost:8080
VITE_APP_TITLE=IM聊天软件管理后台
```

### 4. 启动开发服务器
```bash
npm run dev
# 或
yarn dev
```

访问地址：http://localhost:3001

## 三、项目结构说明

```
admin/
├── src/
│   ├── api/              # API接口定义
│   ├── components/       # 公共组件
│   │   └── Layout/       # 布局组件
│   ├── views/            # 页面视图
│   │   ├── login/        # 登录页
│   │   ├── dashboard/     # 仪表盘
│   │   ├── user/         # 用户管理
│   │   ├── permission/   # 权限管理
│   │   ├── finance/      # 资金管理
│   │   ├── config/       # 功能配置
│   │   ├── content/       # 内容安全
│   │   ├── statistics/   # 数据统计
│   │   └── log/          # 操作日志
│   ├── router/           # 路由配置
│   ├── store/            # 状态管理
│   ├── utils/            # 工具函数
│   ├── types/            # TypeScript类型
│   └── styles/           # 样式文件
```

## 四、开发规范

### 1. 代码风格
- 使用 ESLint 和 Prettier 进行代码格式化
- 遵循 Vue 3 Composition API 规范
- 使用 TypeScript 进行类型定义

### 2. 组件开发
- 组件使用 `<script setup lang="ts">` 语法
- 组件命名使用 PascalCase
- 组件文件使用 kebab-case

### 3. API 调用
- 所有 API 调用统一使用 `src/utils/request.ts`
- API 接口定义放在 `src/api/` 目录
- 使用 TypeScript 定义请求和响应类型

### 4. 状态管理
- 使用 Pinia 进行状态管理
- Store 文件放在 `src/store/` 目录
- 按功能模块划分 Store

## 五、常用命令

```bash
# 开发运行
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 代码检查
npm run lint

# 代码格式化
npm run format
```

## 六、下一步开发

### 1. 完善 API 接口
在 `src/api/` 目录下创建对应的 API 文件：
- `user.ts` - 用户管理API
- `permission.ts` - 权限管理API
- `finance.ts` - 资金管理API
- `config.ts` - 功能配置API
- `content.ts` - 内容安全API
- `statistics.ts` - 数据统计API
- `log.ts` - 操作日志API

### 2. 实现页面功能
在各个 `views/` 目录下的页面中实现具体功能：
- 数据获取和展示
- 表单提交和验证
- 数据筛选和分页
- 图表展示

### 3. 后端 API 对接
根据 `ADMIN_DESIGN.md` 中的 API 设计，在后端实现对应的接口。

## 七、注意事项

1. **跨域问题**
   - 开发环境已配置代理，生产环境需要配置 CORS
   - 代理配置在 `vite.config.ts` 中

2. **认证问题**
   - 登录后 token 存储在 localStorage
   - 请求拦截器自动添加 Authorization header
   - token 过期会自动跳转到登录页

3. **路由守卫**
   - 所有需要认证的路由都会检查 token
   - 未登录会自动跳转到登录页

4. **环境变量**
   - 开发环境使用 `.env.development`
   - 生产环境使用 `.env.production`
   - 环境变量必须以 `VITE_` 开头

## 八、问题排查

### 1. 依赖安装失败
```bash
# 清除缓存重新安装
rm -rf node_modules package-lock.json
npm install
```

### 2. 端口被占用
修改 `vite.config.ts` 中的 `server.port` 配置

### 3. API 请求失败
- 检查后端服务是否启动
- 检查 API 地址配置是否正确
- 检查网络连接和跨域配置

## 九、参考文档

- [Vue 3 文档](https://cn.vuejs.org/)
- [Element Plus 文档](https://element-plus.org/zh-CN/)
- [Vite 文档](https://cn.vitejs.dev/)
- [Pinia 文档](https://pinia.vuejs.org/zh/)
- [Vue Router 文档](https://router.vuejs.org/zh/)

