# 玥汐 - AI智能体社交APP

## 项目简介

玥汐是一个短视频社交APP，采用暗色主题和黑灰色高级暗金风格设计。APP提供完整的用户界面，包括视频流、消息、个人主页、AI智能体创作和发现等核心功能。

## 技术栈

- **框架**: React 18 + TypeScript
- **样式**: Tailwind CSS v4.0
- **图标**: Lucide React
- **UI组件**: Shadcn/ui
- **状态管理**: React Hooks (useState)
- **路由管理**: 自定义页面历史栈

## 设计规范

### 配色方案
- **主色调**: 黑灰色 (#000000, #1a1a1a, #2a2a2a)
- **强调色**: 柔和米黄色 (#E8D4A8)
- **辅助色**: 深金色 (#C4A870)
- **背景**: 纯黑 (#000000)
- **边框**: 灰色系 (#gray-800, #gray-900)

### 设计原则
- 不使用Tailwind的字体大小、字重和行高类（除非特别指定）
- 底部导航栏固定定位，透明背景
- 所有返回按钮使用页面历史栈管理
- 保持一致的暗金色主题配色

## 项目结构

```
├── App.tsx                          # 主应用入口，路由管理
├── components/
│   ├── SplashScreen.tsx            # 启动页面
│   ├── LoginPage.tsx               # 登录页面
│   ├── HomePage.tsx                # 首页视频流
│   ├── MessagePage.tsx             # 消息页面
│   ├── ProfilePage.tsx             # 个人主页
│   ├── DiscoverPage.tsx            # 发现页面
│   ├── AssistantPage.tsx           # AI智能体页面
│   ├── AssistantChatPage.tsx       # 智能体对话页面
│   ├── ChatPage.tsx                # 聊天页面
│   ├── CreatePage.tsx              # 创作中心
│   ├── CreateAssistantPage.tsx     # 创建智能体
│   ├── CreateAvatarImagePage.tsx   # 创建头像
│   ├── CreateVideoPage.tsx         # 创建视频
│   ├── CreateVoicePage.tsx         # 创建语音
│   ├── CreateImagePage.tsx         # 创建图片
│   ├── CreateStoryPage.tsx         # 创建故事
│   ├── CreateGroupPage.tsx         # 创建群组
│   ├── InspirationPage.tsx         # 灵感广场
│   ├── MyDraftsPage.tsx            # 我的草稿
│   ├── VoiceSettingsPage.tsx       # 声音设置
│   ├── ChatBackgroundMusicPage.tsx # 背景音乐设置
│   ├── StatusBar.tsx               # 状态栏组件
│   ├── BottomNav.tsx               # 底部导航栏
│   ├── BottomSection.tsx           # 底部区域组件
│   ├── figma/
│   │   └── ImageWithFallback.tsx   # 图片回退组件
│   └── ui/                         # Shadcn UI组件库
└── styles/
    └── globals.css                 # 全局样式

```

## 核心功能

### 1. 启动流程
- **启动页面**: 2.5秒动画展示，自动跳转
- **登录页面**: 支持手机号/邮箱登录，验证码验证

### 2. 主要页面

#### 首页 (HomePage)
- 全屏视频流展示
- 上下滑动切换视频
- 用户信息卡片
- 视频互动按钮（点赞、评论、分享）

#### 消息页面 (MessagePage)
- 会话列表
- 未读消息提示
- 搜索功能

#### 个人主页 (ProfilePage)
- 用户资料展示
- 作品网格展示
- 统计数据（粉丝、关注、获赞）

#### 发现页面 (DiscoverPage)
- 推荐内容
- 分类浏览
- 热门话题

#### AI智能体 (AssistantPage)
- 我创建的智能体列表
- 对话历史记录
- 智能体卡片展示
- 一键开启对话

#### 智能体对话 (AssistantChatPage)
- 沉浸式对话界面
- 自定义背景场景
- 语音播放功能
- 聊天气泡展示

### 3. 创作功能

#### 创作中心 (CreatePage)
- 创建AI智能体
- 创建视频
- 创建语音
- 创建图片
- 创建故事
- 创建群组
- 灵感广场
- 草稿管理

#### 创建智能体 (CreateAssistantPage)
- 头像设置
- 昵称和性别
- 性格设定
- 简介和开场白
- 声音选择
- 高级设置

### 4. 聊天功能

#### 聊天页面 (ChatPage)
- 对话记录侧边栏
- 我创建的智能体快捷切换
- 聊天历史分组（今天、昨天、一周、更早）
- 语音设置入口
- 背景音乐设置入口

#### 声音设置 (VoiceSettingsPage)
- 内置声音库
- 我的声音库
- 声音试听
- 声音参数调节

#### 背景音乐 (ChatBackgroundMusicPage)
- 内置音乐
- 自定义音乐
- 音乐试听
- 播放控制

## 导航系统

### 底部导航栏
- 首页 (Home)
- 消息 (Message)
- 创作 (Create - 中央浮动按钮)
- 发现 (Discover)
- 我的 (Profile)

### 页面历史栈
使用自定义历史栈管理页面导航：
- 支持前进/后退
- 返回按钮回到上一页
- 保持导航状态

## 使用说明

### 安装依赖
```bash
npm install
```

### 开发运行
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

## 主要依赖

```json
{
  "react": "^18.0.0",
  "lucide-react": "latest",
  "motion": "latest",
  "tailwindcss": "^4.0.0"
}
```

## 路由配置

应用使用自定义页面历史栈进行路由管理，支持以下页面类型：

```typescript
type PageType = 
  | 'splash'          // 启动页
  | 'login'           // 登录页
  | 'home'            // 首页
  | 'message'         // 消息
  | 'discover'        // 发现
  | 'profile'         // 个人主页
  | 'assistant'       // AI智能体
  | 'assistantChat'   // 智能体对话
  | 'chat'            // 聊天
  | 'create'          // 创作中心
  | 'createAssistant' // 创建智能体
  | 'createVideo'     // 创建视频
  | 'createVoice'     // 创建语音
  | 'createImage'     // 创建图片
  | 'createStory'     // 创建故事
  | 'createGroup'     // 创建群组
  | 'inspiration'     // 灵感广场
  | 'drafts'          // 草稿
  | 'voiceSettings'   // 声音设置
  | 'chatMusic';      // 背景音乐
```

## 组件说明

### StatusBar
顶部状态栏，显示时间、信号、电池等信息

### BottomNav
底部导航栏组件，包含5个主要导航项

### BottomSection
底部区域容器，根据当前页面显示导航栏和/或输入框

### ImageWithFallback
带回退功能的图片组件，确保图片加载失败时的优雅降级

## 样式系统

### 全局CSS变量
定义在 `styles/globals.css` 中：
- 排版系统
- 颜色主题
- 间距系统
- 圆角规范
- 阴影效果

### Tailwind配置
使用Tailwind v4.0，不需要单独的配置文件

## 开发注意事项

1. **不要修改字体样式类**: 除非明确需要，不使用text-{size}、font-{weight}等类
2. **保持主题一致**: 所有新增功能必须使用#E8D4A8暗金色主题
3. **底部导航固定**: 确保底部导航在所有需要的页面保持可见
4. **历史栈管理**: 使用handleBack而不是直接跳转到首页
5. **图片使用**: 优先使用ImageWithFallback组件

## 功能扩展建议

- [ ] 添加视频播放器组件
- [ ] 实现真实的API集成
- [ ] 添加用户认证系统
- [ ] 实现数据持久化
- [ ] 添加消息推送功能
- [ ] 优化动画性能
- [ ] 添加国际化支持

## 版本历史

### v1.0.0 (当前版本)
- ✅ 完整的页面结构
- ✅ 启动页和登录页
- ✅ 五大核心页面
- ✅ AI智能体创建和对话
- ✅ 创作中心功能
- ✅ 聊天功能和设置
- ✅ 暗金色主题设计

## 许可证

此项目仅供学习和演示使用

## 联系方式

如有问题，请联系开发团队

---

**玥汐 - 探索无限可能的智能对话** ✨
