# Product Specification: 月汐（Yuexi）AI 成长陪伴 App

**Feature Branch**: `001-yuexi-product-spec`  
**Created**: 2025-10-22  
**Status**: Draft  
**Input**: 用户描述（摘要）：目标驱动、形象化陪伴、剧本式交互、用户共创；首页布局、智能体创建流程、剧本短剧功能、学习规划与成长追踪、公域分享与推荐、技术架构（千问+RAG+关系设定）、UI/UX 细节。

## User Scenarios & Testing (mandatory)

### User Story 1 - 创建并使用个人智能体进行练习（P1）

用户创建一个以“口语陪练”为目标的智能体，并在对话界面完成 1 次有效练习。

**Why this priority**: 直接体现产品核心价值（目标驱动+陪伴）。

**Independent Test**: 新用户零社交依赖，自主创建并完成一次练习，得到反馈与进度更新。

**Acceptance Scenarios**:

1. Given 新用户首次打开 App，When 点击“创建 AI 智能体”并完成 3 步基础/角色/关系设定，Then 成功创建智能体并跳转对话页。
2. Given 已创建智能体，When 输入一条练习请求，Then AI 以 SSE 流式输出，显示思考状态与逐步生成消息。
3. Given 完成一段对话，When 结束当日练习，Then 记录学习时长并生成当日反馈，进度条更新。

---

### User Story 2 - 使用系统/社区剧本进行场景化演练（P1）

用户从“系统预设/社区模板”选择剧本，进行场景化演练并完成收尾与评价。

**Why this priority**: 强化沉浸式练习效果，形成差异化。

**Independent Test**: 无需个人知识库即可完成一次完整剧本演练并获得评分卡片。

**Acceptance Scenarios**:

1. Given 剧本设定轮次为 N，When 对话轮次达到 0.7N，Then AI 开始引导总结与收尾提示。
2. Given 达到 N 轮或满足结束条件，When 触发结尾，Then 显示评分卡片与改进建议。
3. Given 固定结局型剧本（如面试），When 实时评分 <70/70-89/90-100，Then 分别给出对应结局与建议。

---

### User Story 3 - 公域智能体浏览、分享与使用（P2）

用户浏览公域智能体，按标签/推荐使用他人创建的智能体，或分享自己的智能体。

**Why this priority**: 形成内容生态与增长。

**Independent Test**: 不创建也可使用公域智能体；分享自己的智能体并通过自动审核上线。

**Acceptance Scenarios**:

1. Given 用户在首页，When 滚动卡片列表，Then 按推荐算法展示个性化与榜单内容。
2. Given 用户点击“分享到公域”，When 填写简介与权限并提交，Then 通过自动审核后可被检索与推荐。
3. Given 用户举报某智能体，When 进入审核队列，Then 支持人工抽检并处理结果回传。

---

### User Story 4 - 知识库上传与 RAG 辅助（P2）

用户为智能体上传 PDF/TXT 或链接，AI 可结合知识库回答。

**Why this priority**: 使智能体更“专业化”。

**Independent Test**: 完成上传、索引构建后，相关问答命中知识片段并标注引用。

**Acceptance Scenarios**:

1. Given 用户上传文档，When 转码与切分完成，Then 构建向量索引并可查询。
2. Given 对话中触发检索，When 命中片段，Then 回复包含引用标注与可展开摘要。

---

### Edge Cases

- 连续多日未打卡：提示柔性恢复计划（不连续清零）。
- 知识库上传含敏感内容：自动拦截并给出可见原因与处理建议。
- 社区剧本高并发热度：读多写少，启用分页与静态缓存策略。
- SSE 断线：自动重连与断点续传（最近一条完成后继续）。

## Requirements (mandatory)

### Functional Requirements

- FR-001: 用户可创建/编辑/删除个人智能体（名称、形象、类型、背景、风格、领域、关系、目标）。
- FR-002: 支持系统模板与用户上传（照片→3D 虚拟形象）。
- FR-003: 支持系统预设剧本、用户自定义剧本、社区模板剧本的选择与使用。
- FR-004: 对话采用 SSE 流式返回，显示“在线/思考中”状态。
- FR-005: 支持目标设定、每日打卡、进度与统计面板、评分卡片、改进建议。
- FR-006: 支持知识库上传（PDF/TXT/URL），构建向量索引并在对话中引用。
- FR-007: 公域分享与审核（自动+抽检），支持免费/付费/限时免费；支持举报。
- FR-008: 推荐系统：新手友好、相似类型、热门榜单与个性化推荐。
- FR-009: 移动端遵循 TypeScript + NativeWind + React Query；组件对齐 MD3。
- FR-010: 后端 RESTful，统一返回 `{ code, message, data, timestamp }`；审计敏感操作。
- FR-011: AI 超时 30s、阿里云内容安全过滤、Qdrant 作为向量库。
- FR-012: 允许 Figma MCP 用于设计资产同步与组件草稿，需通过适配层接入。

### Key Entities

- UserProfile：用户基本信息、等级、连续打卡天数等。
- Agent：智能体定义（名称、形象、类型、背景、风格、领域、关系、目标、可见性）。
- KnowledgeSource：文件/URL、解析进度、分片与向量索引状态。
- Script（剧本）：系统/自定义/社区，场景描述、角色设定、目标、结束条件、评分规则。
- Session/Message：对话会话与消息（SSE 流水）、引用片段。
- Goal/Plan/Task：目标、周里程碑与每日任务。
- Progress/Scorecard：学习记录、评分与建议。
- Share/Rating/Report：公域分享、评分与举报。
- RecommendationFeed：推荐记录与来源特征。

## Success Criteria (mandatory)

### Measurable Outcomes

- SC-001: 新用户 5 分钟内可创建并完成一次剧本演练（≥85% 成功率）。
- SC-002: SSE 首次字节时间 < 1.5s，95 百分位对话响应 < 6s。
- SC-003: 7 日留存提升 ≥ 15%，连续打卡用户比例 ≥ 40%。
- SC-004: 命中知识库的问答正确引用率 ≥ 95%。
- SC-005: 内容安全误拦截率 ≤ 1%，违规内容漏拦 ≤ 0.1%。

## Architecture & Contracts (derived from Constitution)

### Mobile (React Native + Expo)
- UI：React Native Paper（MD3）或 Figma 组件经适配层；统一使用 TypeScript 与 NativeWind `className`。
- 数据：Zustand 管本地状态，React Query 封装 API；统一错误与重试策略。
- 导航：底部导航（首页/探索/智能体/消息/我的）；卡片交互（点击进入/长按编辑）。

### Backend (Nest.js + PostgreSQL + Prisma)
- RESTful 资源：/agents, /scripts, /sessions, /messages, /goals, /plans, /progress, /knowledge, /shares, /ratings, /reports, /recommendations
- 统一响应：`{ code, message, data, timestamp }`
- 审计：敏感操作记录操作者/资源/参数摘要/结果/时间/IP。

### AI Service (FastAPI + Qwen + LangChain/LangGraph + Qdrant)
- /chat.stream (SSE)：对话接口（含 RAG 命中片段标注）。
- /knowledge/upload：上传与解析；/knowledge/index：构建索引；/knowledge/search：检索。
- 内容安全：阿里云文本/图片审核；不合规直接拦截并返回原因码。
- 超时：全链路 30s；中间结果采用分块流出。

### Sample Contracts

- Response Shape（统一）：
```json
{ "code": 0, "message": "OK", "data": {"...": "..."}, "timestamp": 1690000000000 }
```

- SSE Event（chat.stream）：
```text
id: 123\nevent: token\ndata: {"text":"...","refs":[{"sourceId":"doc1","chunkId":"c3"}] }\n\n
id: 123\nevent: end\ndata: {"usage":{"input":123,"output":456}}\n\n
```

## UI/UX Notes

- 首页结构：头像/昵称 + 签到；搜索/菜单；智能体卡片（创建入口+公域卡片）；底部导航。
- 卡片交互：点击进入，长按“编辑/删除/分享”。
- 对话界面：顶部状态；中部气泡（AI 左/用户右）；底部输入（表情/语音）。
- 视觉：深色背景 + 紫色渐变；大图真人形象；毛玻璃与圆角；右侧悬浮按钮。

## Open Questions

- 变现与公域付费规则细节（税务与分成）。
- 实名/未成年人保护要求与家长监管。
- 模型与提示词安全基线（避免虚假医疗/法律建议）。
- 剧本评分与作弊检测（例：Prompt 注入规避评分）。
