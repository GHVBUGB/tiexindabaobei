# 玥汐 APP - 安装和部署指南

## 快速开始

### 前置要求

- Node.js 18.0 或更高版本
- npm 或 yarn 包管理器
- 现代浏览器（Chrome、Firefox、Safari、Edge）

### 1. 创建项目

```bash
# 使用 Vite 创建 React + TypeScript 项目
npm create vite@latest yuexi-app -- --template react-ts

# 进入项目目录
cd yuexi-app
```

### 2. 安装依赖

```bash
# 安装基础依赖
npm install

# 安装 Tailwind CSS v4
npm install tailwindcss@next @tailwindcss/vite@next

# 安装图标库
npm install lucide-react

# 安装动画库
npm install motion

# 安装其他UI组件依赖
npm install class-variance-authority clsx tailwind-merge
npm install @radix-ui/react-slot
```

### 3. 复制项目文件

按照以下结构复制所有文件到项目中：

```
src/
├── App.tsx                    # 从当前项目复制
├── components/                # 复制整个components文件夹
│   ├── SplashScreen.tsx
│   ├── LoginPage.tsx
│   ├── HomePage.tsx
│   ├── ... (所有其他组件)
│   ├── figma/
│   │   └── ImageWithFallback.tsx
│   └── ui/                    # Shadcn UI组件
│       └── ... (所有UI组件)
└── styles/
    └── globals.css           # 全局样式文件
```

### 4. 配置 Vite

编辑 `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

### 5. 更新 main.tsx

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### 6. 配置 TypeScript

确保 `tsconfig.json` 包含路径别名配置：

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### 7. 运行项目

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 文件清单

### 核心文件

- ✅ App.tsx - 主应用入口
- ✅ styles/globals.css - 全局样式

### 页面组件 (19个)

- ✅ SplashScreen.tsx - 启动页
- ✅ LoginPage.tsx - 登录页
- ✅ HomePage.tsx - 首页
- ✅ MessagePage.tsx - 消息页
- ✅ ProfilePage.tsx - 个人主页
- ✅ DiscoverPage.tsx - 发现页
- ✅ AssistantPage.tsx - AI智能体
- ✅ AssistantChatPage.tsx - 智能体对话
- ✅ ChatPage.tsx - 聊天页
- ✅ CreatePage.tsx - 创作中心
- ✅ CreateAssistantPage.tsx - 创建智能体
- ✅ CreateAvatarImagePage.tsx - 创建头像
- ✅ CreateVideoPage.tsx - 创建视频
- ✅ CreateVoicePage.tsx - 创建语音
- ✅ CreateImagePage.tsx - 创建图片
- ✅ CreateStoryPage.tsx - 创建故事
- ✅ CreateGroupPage.tsx - 创建群组
- ✅ InspirationPage.tsx - 灵感广场
- ✅ MyDraftsPage.tsx - 我的草稿
- ✅ VoiceSettingsPage.tsx - 声音设置
- ✅ ChatBackgroundMusicPage.tsx - 背景音乐

### 公共组件 (3个)

- ✅ StatusBar.tsx - 状态栏
- ✅ BottomNav.tsx - 底部导航
- ✅ BottomSection.tsx - 底部区域

### 工具组件 (1个)

- ✅ figma/ImageWithFallback.tsx - 图片回退

### UI组件库 (Shadcn - 40+个)

位于 `components/ui/` 目录，包括但不限于：
- button.tsx
- input.tsx
- card.tsx
- dialog.tsx
- ... 等

## 常见问题

### Q: 图片无法加载？

A: 检查 `ImageWithFallback` 组件是否正确导入，确保使用的是有效的图片URL。

### Q: Tailwind样式不生效？

A: 确保：
1. `@tailwindcss/vite` 插件已正确配置
2. `globals.css` 已在 `main.tsx` 中导入
3. 使用的是 Tailwind v4 语法

### Q: 页面跳转不工作？

A: 检查：
1. `App.tsx` 中的路由配置
2. `handlePageChange` 函数是否正确传递
3. 页面历史栈管理是否正常

### Q: 组件找不到？

A: 确保：
1. 所有组件文件都已复制到正确位置
2. import 路径正确（注意大小写）
3. TypeScript配置的路径别名正确

## 环境变量配置（可选）

创建 `.env` 文件：

```env
# API配置（如果需要）
VITE_API_BASE_URL=https://api.example.com

# Unsplash API Key（如果使用真实API）
VITE_UNSPLASH_API_KEY=your_api_key_here
```

## 部署

### Vercel 部署

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel
```

### Netlify 部署

```bash
# 安装 Netlify CLI
npm i -g netlify-cli

# 部署
netlify deploy
```

### 自定义服务器

```bash
# 构建项目
npm run build

# dist 目录就是静态文件，可部署到任何静态服务器
```

## 性能优化建议

1. **代码分割**: 使用 React.lazy 和 Suspense 进行路由级代码分割
2. **图片优化**: 使用 WebP 格式，添加图片懒加载
3. **依赖优化**: 移除未使用的依赖和组件
4. **构建优化**: 启用生产模式构建和压缩

## 开发工具推荐

- **VS Code**: 推荐使用的代码编辑器
- **扩展插件**:
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - TypeScript Vue Plugin
  - Path Intellisense

## 下一步

1. 根据实际需求调整组件
2. 集成真实的后端API
3. 添加数据持久化
4. 实现用户认证
5. 添加更多功能

## 技术支持

如遇问题，请检查：
1. Node.js 版本是否符合要求
2. 依赖是否完整安装
3. 文件路径是否正确
4. 控制台是否有错误信息

---

祝您使用愉快！✨
