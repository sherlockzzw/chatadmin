# 管理后台设计文档

## 一、技术选型

### 前端框架
- **Vue 3** + **TypeScript**: 现代化的前端框架，提供类型安全
- **Vite**: 快速的构建工具，开发体验优秀
- **Element Plus**: 成熟的UI组件库，适合后台管理系统
- **Pinia**: Vue 3官方推荐的状态管理库
- **Vue Router**: 官方路由管理
- **Axios**: HTTP客户端
- **ECharts**: 数据可视化图表库

### 选择理由
1. **Vue 3**: 项目已有webchat使用Vue，保持技术栈一致性
2. **Element Plus**: 组件丰富，文档完善，适合快速开发后台系统
3. **TypeScript**: 提供类型安全，减少运行时错误
4. **Vite**: 开发启动快，热更新迅速

## 二、架构设计

### 2.1 目录结构
```
admin/
├── public/                 # 静态资源
├── src/
│   ├── api/                # API接口定义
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
│   │   ├── content/        # 内容安全
│   │   ├── statistics/     # 数据统计
│   │   └── log/            # 操作日志
│   ├── router/             # 路由配置
│   ├── store/              # 状态管理
│   ├── utils/              # 工具函数
│   ├── types/              # TypeScript类型定义
│   └── styles/             # 样式文件
```

### 2.2 功能模块设计

#### 1. 权限组管理模块
**功能点：**
- 创建/编辑权限组（普通用户组、VIP组、管理员组等）
- 批量或单独分配用户到权限组
- 精细化权限配置：
  - 双向删除/撤回消息权限
  - 创建群聊/频道权限
  - 红包转账使用权限
  - 易翻译调用权限
  - 充值提现权限
- 一键启停全平台功能

**API设计：**
```
GET    /admin/permission/groups          # 获取权限组列表
POST   /admin/permission/group           # 创建权限组
PUT    /admin/permission/group/:id       # 更新权限组
DELETE /admin/permission/group/:id       # 删除权限组
POST   /admin/permission/assign          # 分配用户到权限组
POST   /admin/permission/feature/toggle   # 一键启停功能
```

#### 2. 功能配置模块
**功能点：**
- **表情包配置**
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

**API设计：**
```
GET  /admin/config/emoji                 # 获取表情包配置
POST /admin/config/emoji                 # 更新表情包配置
GET  /admin/config/translate             # 获取易翻译配置
POST /admin/config/translate             # 更新易翻译配置
GET  /admin/config/group                 # 获取群组配置
POST /admin/config/group                  # 更新群组配置
GET  /admin/config/redpacket              # 获取红包配置
POST /admin/config/redpacket              # 更新红包配置
```

#### 3. 资金管控模块
**功能点：**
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

**API设计：**
```
GET  /admin/finance/config                # 获取资金配置
POST /admin/finance/config                # 更新资金配置
GET  /admin/finance/records               # 获取资金流水
GET  /admin/finance/records/export        # 导出资金流水
GET  /admin/finance/recharge/pending      # 获取待审核充值
POST /admin/finance/recharge/audit        # 审核充值
GET  /admin/finance/withdraw/pending      # 获取待审核提现
POST /admin/finance/withdraw/audit        # 审核提现
POST /admin/finance/balance/adjust         # 调整用户余额
```

#### 4. 内容安全模块
**功能点：**
- 拦截违规自定义表情包
- 拦截异常资金操作
- 自动记录日志并提醒管理员
- 留存权限组变更、功能配置调整、异常拦截等操作记录
- 便于追溯审计

**API设计：**
```
GET  /admin/content/violations            # 获取违规内容
POST /admin/content/violation/delete      # 删除违规内容
GET  /admin/content/abnormal              # 获取异常操作
POST /admin/content/abnormal/block         # 拦截异常操作
```

#### 5. 数据统计模块
**功能点：**
- 各功能使用频次统计
- 资金流水明细统计
- 站点点击/举报量统计
- 生成分析报表
- 各终端活跃用户数统计
- 功能使用占比统计
- 按终端维度导出数据报表

**API设计：**
```
GET  /admin/statistics/usage              # 功能使用统计
GET  /admin/statistics/finance             # 资金流水统计
GET  /admin/statistics/terminal            # 终端统计
GET  /admin/statistics/export              # 导出报表
```

#### 6. 操作日志模块
**功能点：**
- 权限组变更记录
- 功能配置调整记录
- 异常拦截记录
- 资金操作记录
- 支持筛选、查询、导出

**API设计：**
```
GET  /admin/log/list                      # 获取操作日志
GET  /admin/log/export                     # 导出操作日志
```

#### 7. 用户管理模块
**功能点：**
- 用户列表查询（分页、筛选）
- 用户详情查看
- 用户状态管理（启用/禁用）
- 用户余额管理
- 用户操作日志查看

**API设计：**
```
GET  /admin/user/list                     # 获取用户列表
GET  /admin/user/info                      # 获取用户详情
POST /admin/user/add                       # 创建用户
PUT  /admin/user/update                    # 更新用户
POST /admin/user/disable                   # 禁用用户
```

## 三、后端API扩展需求

### 3.1 需要新增的API接口

#### 权限管理相关
- 权限组CRUD接口
- 用户权限分配接口
- 功能开关接口

#### 配置管理相关
- 表情包配置接口
- 易翻译配置接口
- 群组配置接口
- 红包配置接口

#### 资金管理相关
- 资金配置接口
- 资金流水查询接口
- 充值/提现审核接口
- 余额调整接口

#### 内容安全相关
- 违规内容查询接口
- 异常操作查询接口
- 拦截操作接口

#### 数据统计相关
- 各类统计数据接口
- 报表导出接口

#### 操作日志相关
- 日志查询接口
- 日志导出接口

### 3.2 数据库扩展需求

#### 权限组表 (permission_groups)
```sql
CREATE TABLE permission_groups (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL COMMENT '权限组名称',
  description TEXT COMMENT '描述',
  permissions JSON COMMENT '权限配置JSON',
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL
);
```

#### 功能配置表 (system_config)
```sql
CREATE TABLE system_config (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  config_key VARCHAR(100) NOT NULL UNIQUE COMMENT '配置键',
  config_value JSON COMMENT '配置值JSON',
  description TEXT COMMENT '描述',
  updated_at BIGINT NOT NULL
);
```

#### 操作日志表 (admin_logs)
```sql
CREATE TABLE admin_logs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  admin_id BIGINT NOT NULL COMMENT '管理员ID',
  action_type VARCHAR(50) NOT NULL COMMENT '操作类型',
  description TEXT COMMENT '操作描述',
  target_type VARCHAR(50) COMMENT '目标类型',
  target_id BIGINT COMMENT '目标ID',
  ip_address VARCHAR(50) COMMENT 'IP地址',
  created_at BIGINT NOT NULL,
  INDEX idx_admin_id (admin_id),
  INDEX idx_action_type (action_type),
  INDEX idx_created_at (created_at)
);
```

## 四、开发计划

### 阶段一：基础框架搭建（已完成）
- ✅ 项目初始化
- ✅ 技术栈配置
- ✅ 基础组件和布局
- ✅ 路由和状态管理

### 阶段二：核心功能开发
1. **用户管理模块**
   - 用户列表查询
   - 用户详情查看
   - 用户状态管理

2. **权限管理模块**
   - 权限组管理
   - 用户权限分配
   - 功能权限配置

3. **功能配置模块**
   - 表情包配置
   - 易翻译配置
   - 群组配置
   - 红包配置

### 阶段三：高级功能开发
1. **资金管理模块**
   - 资金流水查询
   - 充值提现审核
   - 余额调整

2. **内容安全模块**
   - 违规内容管理
   - 异常操作拦截

3. **数据统计模块**
   - 各类统计图表
   - 报表导出

4. **操作日志模块**
   - 日志查询
   - 日志导出

### 阶段四：优化和完善
- 性能优化
- 用户体验优化
- 安全性增强
- 测试和文档

## 五、注意事项

1. **安全性**
   - 所有敏感操作需要二次确认
   - 资金操作需要详细日志记录
   - 权限验证要严格

2. **用户体验**
   - 操作反馈要及时
   - 数据加载要有loading状态
   - 错误提示要友好

3. **性能**
   - 大数据量列表要分页
   - 图表数据要按需加载
   - 合理使用缓存

4. **可维护性**
   - 代码要模块化
   - 组件要复用
   - 类型定义要完善

