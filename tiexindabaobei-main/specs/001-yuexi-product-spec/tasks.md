# 任务清单：Yuexi AI 成长陪伴

**输入**: 来自 `/specs/001-yuexi-product-spec/` 的设计文档  
**前置条件**: 必需 plan.md、spec.md（用于用户故事）

## 格式: `[ID] [P?] [Story] 描述`

- **[P]**: 可并行（不同文件、无依赖冲突）
- **[Story]**: 所属用户故事（如 US1、US2、US3）
- 描述中必须包含明确文件路径

---

## 阶段 1：初始化（共享基础设施）

**目的**: 项目初始化与基础结构搭建

- [x] T001 按计划在仓库根目录创建结构（backend/、ai-service/、app/、infra/）
- [x] T002 [P] 在 `backend/` 初始化 Nest.js 10 项目并启用 Swagger
- [x] T003 [P] 在 `ai-service/` 初始化 FastAPI 项目并配置 uvicorn
- [x] T004 [P] 在 `app/` 初始化 Expo SDK 51 结构并配置 Expo Router
- [x] T005 [P] 在根与各子项目添加 TypeScript、ESLint、Prettier 配置
- [x] T006 创建 `infra/docker-compose.yml`（postgres/redis/qdrant/各服务）
- [x] T007 创建 `infra/nginx/default.conf`（API、SSE、WebSocket 反向代理）

## 沟通与命名规则（系统级）

为提高协作与可追溯性，后续当你描述“某个模块/页面/按钮”时，我在回复中将同时使用“官方术语”精确指代对应实现，包含但不限于：

- Route（Expo Router 路由路径）：如 `(tabs)/index`、`(tabs)/agent/chat`
- Screen（导航栈中的 Screen 名）：如 `Stack.Screen name="chat"`
- Component（组件文件路径）：如 `app/components/BottomTabBar.tsx`
- Tab（底部导航项）：如 `Tab: agent`（中间按钮，仅图标，无 label）
- Style/变量：如 `MessageInputBar.bottomOffset`、`headerTop`、`NAV_HEIGHT`

示例：
- “将中间按钮跳转到创建页” → 我会回复：修改 `Tab: agent` 的目标为 `Route (tabs)/agent/index`；禁用 `index` 页 `createCard` 的 onPress。 
- “对话框上移 8px” → 我会回复：调整 `Route (tabs)/agent/chat` 的 `MessageInputBar.bottomOffset += 8`；并联动 `cardWrap.bottom` 保持间距。

这样你下次可以直接用专业术语说：
- “请把 `(tabs)/index` 的 `headerTop` +6；`(tabs)/agent/chat` 的 `MessageInputBar` 上移 8px；中间 `Tab: agent` 保持仅图标无 label”。

- [x] T008 在仓库根添加 `.env.example`（DB/Redis/OSS/AI 等密钥占位）

---

## 阶段 2：基础能力（阻塞项）

**目的**: 所有用户故事开始前必须完成的核心基础设施

- [x] T009 在 `backend/prisma/schema.prisma` 建立 Prisma 模型与初始迁移
- [x] T010 [P] 在 `backend/src/common/interceptors/response.interceptor.ts` 实现统一返回 `{ code,message,data,timestamp }`
- [x] T011 [P] 在 `backend/src/common/filters/http-exception.filter.ts` 实现全局异常与结构化日志
- [x] T012 [P] 在 `backend/src/common/redis/redis.module.ts` 配置 Redis 客户端与缓存模块
- [x] T013 [P] 在 `backend/src/common/oss/oss.service.ts` 封装 OSS SDK 客户端
- [x] T014 [P] 在 `ai-service/main.py` 配置 CORS、日志与错误处理中间件
- [x] T015 [P] 在 `ai-service/services/sse.py` 实现 SSE 工具（生成器+心跳）
- [x] T016 [P] 在 `ai-service/services/qdrant_client.py` 初始化 Qdrant 客户端与健康检查
- [x] T017 [P] 在 `ai-service/services/content_safety.py` 封装阿里云内容安全客户端
- [x] T018 在 `app/theme/tokens.ts` 建立 Paper MD3 ↔ NativeWind 主题 tokens 映射
- [x] T019 在 `app/services/api.ts` 配置 React Query v5 客户端与 API 基址
- [x] T020 在 `app/state/` 建立 Zustand store 外壳
- [x] T021 在 `app/tailwind.config.js` 配置 NativeWind 与 tailwind
- [x] T022 在 `app/app/(tabs)/_layout.tsx` 配置底部导航（home/explore/agent/messages/profile）

**检查点**: 基础就绪——可以开始各用户故事的并行实现

---

## 阶段 3：用户故事 1 - 创建并使用个人智能体进行练习（P1） 🎯 MVP

**目标**: 用户可创建智能体并完成一次 SSE 流式练习

**独立验收**: 新用户创建智能体 → 进入对话 → 流式收到回复 → 记录当日练习

### 后端（US1）
- [ ] T023 [P] [US1] 定义 `Agent` 模型于 `backend/prisma/schema.prisma` 并迁移
- [ ] T024 [US1] 在 `backend/src/agents/agents.controller.ts` 实现 `POST /agents`
- [ ] T025 [US1] 在 `backend/src/agents/agents.controller.ts` 实现 `GET /agents/:id`
- [ ] T026 [US1] 在 `backend/src/common/audit/audit.service.ts` 实现敏感操作审计

### AI 服务（US1）
- [ ] T027 [P] [US1] 在 `ai-service/routers/chat.py` 实现 `/chat/stream` SSE 接口
- [ ] T028 [P] [US1] 在 `ai-service/services/chat.py` 实现 `ChatService.stream_chat`（多提供商故障转移）
- [ ] T029 [US1] 在 `ai-service/services/chat.py` 集成内容安全后处理

### 移动端（US1）
- [ ] T030 [P] [US1] 在 `app/app/agent/create.tsx` 实现创建表单 `CreateAgentScreen`
- [ ] T031 [P] [US1] 在 `app/services/agents.ts` 实现 API hooks：`useCreateAgent`、`useAgent`
- [ ] T032 [US1] 在 `app/app/(tabs)/agent/[id].tsx` 实现带 SSE 的对话页
- [ ] T033 [US1] 在 `app/state/agent.store.ts` 定义 agent/session 的 Zustand 切片

**检查点**: 用户可创建智能体并完成一次流式练习

---

## 阶段 4：用户故事 2 - 使用系统/社区剧本进行场景化演练（P1）

**目标**: 选择剧本演练，0.7N 开始引导收尾，结束显示评分卡片

**独立验收**: 选择剧本 → 0.7N 引导 → 达到结束条件 → 展示评分卡

### 后端（US2）
- [ ] T034 [P] [US2] 定义 `Script` 模型并迁移（Prisma）
- [ ] T035 [US2] 在 `backend/src/scripts/scripts.controller.ts` 实现 `GET /scripts`（分页/筛选）

### AI 服务（US2）
- [ ] T036 [P] [US2] 在 `ai-service/services/chat.py` 增加评分与结束条件管线
- [ ] T037 [US2] 在 `ai-service/routers/chat.py` SSE 发送 `end` 事件与评分负载

### 移动端（US2）
- [ ] T038 [P] [US2] 在 `app/app/explore/index.tsx` 实现剧本列表页
- [ ] T039 [US2] 在 `app/components/Scorecard.tsx` 实现评分卡组件

**检查点**: 可用系统/社区剧本完成一次评分演练

---

## 阶段 5：用户故事 3 - 公域智能体浏览、分享与使用（P2）

**目标**: 浏览与分享公域智能体，自动审核通过后可被推荐

**独立验收**: 分享到公域 → 自动审核通过 → 可检索与推荐

### 后端（US3）
- [ ] T040 [P] [US3] 扩展 `Agent` 字段（isPublic、tags）并迁移
- [ ] T041 [US3] 在 `backend/src/agents/agents.controller.ts` 实现 `POST /agents/:id/share`（含审计）
- [ ] T042 [US3] 在 `backend/src/agents/agents.controller.ts` 实现 `GET /agents/public`（筛选）

### AI/基础设施（US3）
- [ ] T043 [P] [US3] 在 `ai-service/services/content_safety.py` 实现公域分享内容自动审核

### 移动端（US3）
- [ ] T044 [P] [US3] 在 `app/app/(tabs)/index.tsx` 首页展示公域智能体 feed
- [ ] T045 [US3] 在 `app/components/AgentShareSheet.tsx` 实现分享流程 UI

**检查点**: 公域智能体浏览与分享链路可用

---

## 阶段 6：用户故事 4 - 知识库上传与 RAG 辅助（P2）

**目标**: 上传文档构建向量索引，对话命中引用

**独立验收**: 上传→分块→向量化→检索→对话中展示引用

### 后端（US4）
- [ ] T046 [P] [US4] 在 `backend/src/knowledge/knowledge.controller.ts` 实现 OSS 签名上传接口
- [ ] T047 [US4] 在 `backend/src/knowledge/knowledge.service.ts` 持久化 KnowledgeSource 并关联 Agent

### AI 服务（US4）
- [ ] T048 [P] [US4] 在 `ai-service/routers/knowledge.py` 实现 `/knowledge/upload` 解析管线
- [ ] T049 [P] [US4] 在 `ai-service/services/knowledge.py` 实现 `index_document`
- [ ] T050 [US4] 在 `ai-service/services/knowledge.py` 实现 `retrieve` 并注入引用至对话

### 移动端（US4）
- [ ] T051 [P] [US4] 在 `app/components/KnowledgeUploader.tsx` 实现知识上传 UI
- [ ] T052 [US4] 在 `app/components/ChatMessage.tsx` 展示引用徽标与展开

**检查点**: 对话可展示引用并可跳转查看

---

## 阶段 N：打磨与跨切关注点（Polish）

- [ ] T053 [P] 在 `ai-service/metrics/` 增加监控指标（AI 时延、SSE 断线等）
- [ ] T054 [P] 在 `backend/src/common/rate-limit/` 接入 Nest.js throttler 限流
- [ ] T055 [P] 在 `ai-service/routers/images.py` 增加形象生成 API（/images/generate-avatar）
- [ ] T056 [P] 在 `ai-service/routers/tts.py` 增加 TTS 接口与缓存
- [ ] T057 [P] 在 `ai-service/routers/voice_call.py` 实现语音通话 WebSocket；在 `app/hooks/useVoiceCall.ts` 增加 RN Hook
- [ ] T058 在 `specs/001-yuexi-product-spec/quickstart.md` 撰写上手指南
- [ ] T059 在 `backend/src/main.ts` 完成 Swagger/OpenAPI 配置并导出到 `specs/001.../contracts/`

---

## 依赖与执行顺序

### 阶段依赖
- 初始化（阶段 1） → 基础能力（阶段 2） → 用户故事（阶段 3+）

### 用户故事依赖
- US1：无（MVP）
- US2：与 US1 的会话/评分展示可复用，但可独立演练
- US3：可独立；涉及内容安全校验
- US4：依赖向量检索链路与上传能力

### 并行机会
- 标记 [P] 的任务可在不同目录并行推进
- 完成基础能力后，US1/US2/US3/US4 可由不同成员交叉并行

---

## 实施策略

### MVP 优先（仅用户故事 1）
1. 完成阶段 1 + 阶段 2
2. 完成 US1 最小链路（创建→对话→流式→记录）
3. 演示与反馈后再扩展到 US2/US3/US4

### 增量交付
- 每个用户故事完成后即可独立演示/发布，避免阻塞核心价值交付
