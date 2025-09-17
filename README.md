# Web QQ - 简单聊天应用

基于 Next.js 15 + TypeScript 的现代化聊天应用前端，使用最新的技术栈构建。

## 🚀 技术栈

- **前端框架**: Next.js 15 + React 19
- **类型系统**: TypeScript
- **状态管理**: Zustand
- **UI 组件库**: shadcn/ui
- **样式**: Tailwind CSS
- **网络请求**: Axios
- **代码规范**: Biome
- **包管理**: pnpm

## 📁 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── chat/              # 聊天页面
│   ├── login/             # 登录页面
│   ├── register/          # 注册页面
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   └── globals.css        # 全局样式
├── components/            # 组件
│   └── ui/               # shadcn/ui 组件
├── lib/                  # 工具库
│   └── utils.ts          # 通用工具函数
├── services/             # API 服务
│   ├── api.ts           # Axios 配置
│   ├── auth.ts          # 认证相关 API
│   └── chat.ts          # 聊天相关 API
├── stores/               # Zustand 状态管理
│   ├── auth.ts          # 认证状态
│   └── chat.ts          # 聊天状态
└── types/                # TypeScript 类型定义
    └── index.ts         # 通用类型
```

## ✨ 功能特性

### 已实现功能

- ✅ 用户认证（登录/注册）
- ✅ 响应式设计
- ✅ 表单验证
- ✅ 路由保护
- ✅ 聊天界面
- ✅ 消息发送/接收
- ✅ 会话管理
- ✅ 状态持久化

### 核心页面

1. **登录页面** (`/login`)
   - 用户名/密码登录
   - 表单验证
   - 错误提示

2. **注册页面** (`/register`)
   - 用户信息注册
   - 密码确认
   - 邮箱验证

3. **聊天页面** (`/chat`)
   - 会话列表
   - 消息历史
   - 实时聊天
   - 用户头像

## 🛠️ 开发指南

### 环境要求

- Node.js 18+
- pnpm 8+

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

### 代码规范

```bash
# 检查代码规范
pnpm lint

# 格式化代码
pnpm format
```

### 构建生产版本

```bash
pnpm build
pnpm start
```

## 🔧 配置说明

### 环境变量

创建 `.env.local` 文件：

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_WS_URL=ws://localhost:8080
```

### API 接口

项目配置了与后端 go-QQ 服务的 API 集成：

- 基础 URL: `http://localhost:8080`
- 认证接口: `/api/auth/*`
- 聊天接口: `/api/chat/*`

## 📝 使用说明

1. **首次访问**: 应用会自动跳转到登录页面
2. **注册账户**: 点击"立即注册"创建新账户
3. **登录系统**: 使用用户名和密码登录
4. **开始聊天**: 登录后进入聊天界面，选择对话开始聊天

## 🔒 安全特性

- JWT Token 认证
- 路由中间件保护
- 表单输入验证
- XSS 防护
- CSRF 保护

## 🎨 UI/UX 特性

- 现代化设计风格
- 深色/浅色主题支持
- 响应式布局
- 平滑动画效果
- 无障碍访问支持

## 🤝 开发规范

### Git 提交规范

```
feat: 新功能
fix: 修复问题
docs: 文档更新
style: 代码格式
refactor: 重构代码
test: 测试相关
chore: 构建过程或辅助工具的变动
```

### 代码风格

- 使用 TypeScript 严格模式
- 遵循 Biome 代码规范
- 组件使用 React Hooks
- 状态管理使用 Zustand

## 📄 许可证

MIT License
