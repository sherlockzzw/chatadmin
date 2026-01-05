# IM聊天软件 - 管理后台

## 项目简介

这是IM聊天软件的管理后台系统，用于管理用户、权限、资金、内容安全等功能。

## 技术栈

- **框架**: Vue 3 + TypeScript
- **构建工具**: Vite
- **UI组件库**: Element Plus
- **状态管理**: Pinia
- **路由**: Vue Router
- **HTTP客户端**: Axios
- **代码规范**: ESLint + Prettier

## 功能模块

### 1. 权限组管理
- 创建/编辑权限组（普通用户组、VIP组、管理员组等）
- 批量或单独分配用户到权限组
- 精细化管控各功能权限：
  - 双向删除/撤回消息
  - 创建群聊/频道
  - 红包转账使用
  - 易翻译调用
  - 充值提现权限
- 一键启停全平台功能

### 2. 功能配置
- **表情包管控**
  - 启停用户自定义添加权限
  - 调整格式大小限制
  - 拦截违规内容
  - 统计上传数据
- **易翻译配置**
  - 全局启停
  - 设置语言选项
  - 权限组使用权限
  - 每日调用次数限制
  - API密钥配置
  - 使用数据统计
- **群组配置**
  - 管控创建权限
  - 设置群红包发送权限
  - 每日次数上限
- **红包配置**
  - 私聊红包金额范围、个数上限
  - 群聊手气红包金额范围、个数上限
  - 统一管控全平台红包额度规则

### 3. 资金管控
- **充值提现配置**
  - 分别启停功能
  - 设置单用户单日金额上限
  - 提现次数限制（每日3次）
  - 手续费规则配置
- **资金流水管理**
  - 实时记录充值/提现/红包转账/手续费扣除等
  - 包含操作人、金额、状态、审核人、流转类型等信息
  - 支持筛选查询与报表导出
- **审核管理**
  - 审核充值提现申请
  - 拦截高频、账户信息不匹配等异常行为
  - 手动调整用户余额并留存原因

### 4. 内容安全
- 拦截违规自定义表情包
- 拦截异常资金操作
- 自动记录日志并提醒管理员
- 留存权限组变更、功能配置调整、异常拦截等操作记录
- 便于追溯审计

### 5. 数据统计
- 各功能使用频次统计
- 资金流水明细统计
- 站点点击/举报量统计
- 生成分析报表
- 各终端活跃用户数统计
- 功能使用占比统计
- 按终端维度导出数据报表

### 6. 通知管理
- 配置通知消息推送规则
- 管控通知类型及展示样式
- 明确通知消息全局不可删除、不可静音
- 无用户自定义开关权限

### 7. 多端管控
- 配置各终端功能权限
- 单独启停某一端的特定功能
- 统计各终端活跃用户数、功能使用占比
- 支持按终端维度导出数据报表
- 针对不同终端优化安全策略
- 拦截异常跨端登录行为

### 8. 用户管理
- 用户列表查询（分页、筛选）
- 用户详情查看
- 用户状态管理（启用/禁用）
- 用户余额管理
- 用户操作日志查看

### 9. 操作日志
- 权限组变更记录
- 功能配置调整记录
- 异常拦截记录
- 资金操作记录
- 支持筛选、查询、导出

## 项目结构

```
admin/
├── public/                 # 静态资源
├── src/
│   ├── api/                # API接口定义
│   │   ├── user.ts         # 用户管理API
│   │   ├── permission.ts   # 权限管理API
│   │   ├── finance.ts     # 资金管理API
│   │   ├── config.ts       # 功能配置API
│   │   ├── content.ts      # 内容安全API
│   │   ├── statistics.ts   # 数据统计API
│   │   └── log.ts          # 操作日志API
│   ├── assets/             # 资源文件
│   ├── components/         # 公共组件
│   │   ├── Layout/         # 布局组件
│   │   ├── Table/          # 表格组件
│   │   ├── Form/           # 表单组件
│   │   └── Chart/          # 图表组件
│   ├── views/              # 页面视图
│   │   ├── dashboard/      # 仪表盘
│   │   ├── user/           # 用户管理
│   │   ├── permission/     # 权限管理
│   │   ├── finance/        # 资金管理
│   │   ├── config/         # 功能配置
│   │   ├── content/       # 内容安全
│   │   ├── statistics/     # 数据统计
│   │   └── log/            # 操作日志
│   ├── router/             # 路由配置
│   ├── store/              # 状态管理
│   ├── utils/              # 工具函数
│   ├── types/              # TypeScript类型定义
│   ├── styles/            # 样式文件
│   ├── App.vue             # 根组件
│   └── main.ts             # 入口文件
├── .env.development        # 开发环境配置
├── .env.production         # 生产环境配置
├── index.html              # HTML模板
├── package.json            # 依赖配置
├── tsconfig.json           # TypeScript配置
├── vite.config.ts          # Vite配置
└── README.md               # 项目说明
```

## 开发指南

### 安装依赖
```bash
npm install
```

### 开发运行
```bash
npm run dev
```

### 构建生产
```bash
npm run build
```

### 代码检查
```bash
npm run lint
```

## API接口说明

所有API接口统一使用 `/admin` 前缀，需要JWT认证。

### 认证
- 登录: `POST /admin/login`
- 登出: `POST /admin/logout`
- 刷新Token: `POST /admin/refresh`

### 用户管理
- 用户列表: `GET /admin/user/list`
- 用户详情: `GET /admin/user/info`
- 创建用户: `POST /admin/user/add`
- 更新用户: `PUT /admin/user/update`
- 禁用用户: `POST /admin/user/disable`

### 权限管理
- 权限组列表: `GET /admin/permission/groups`
- 创建权限组: `POST /admin/permission/group`
- 更新权限组: `PUT /admin/permission/group`
- 分配用户: `POST /admin/permission/assign`

### 资金管理
- 资金流水: `GET /admin/finance/records`
- 审核申请: `POST /admin/finance/audit`
- 调整余额: `POST /admin/finance/adjust`

### 功能配置
- 获取配置: `GET /admin/config/get`
- 更新配置: `POST /admin/config/update`

### 数据统计
- 统计数据: `GET /admin/statistics/data`
- 导出报表: `GET /admin/statistics/export`

### 操作日志
- 日志列表: `GET /admin/log/list`
- 导出日志: `GET /admin/log/export`

## 环境变量

```env
# API基础地址
VITE_API_BASE_URL=http://localhost:8080

# 应用标题
VITE_APP_TITLE=IM聊天软件管理后台
```

## 注意事项

1. 所有敏感操作都需要二次确认
2. 资金操作需要记录详细日志
3. 权限变更需要通知相关用户
4. 数据导出支持Excel格式
5. 支持多语言（后续扩展）

