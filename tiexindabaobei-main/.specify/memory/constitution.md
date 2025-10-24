# 月汐（Yuexi）工程宪章 / Constitution

本宪章定义本项目在移动端、后端与 AI 服务的技术栈、强制规则与国内合规要求。所有成员必须遵守；违背宪章的改动不可合并。

## 核心不可妥协原则（Non‑Negotiables）

- 必须使用国内可用与合规的云与 AI 服务（阿里云/腾讯云；禁止境外 AI：OpenAI/Claude 等）。
- 移动端所有组件使用 TypeScript，样式统一使用 NativeWind 类名，网络请求用 React Query 封装。
- 后端所有接口遵循 RESTful，统一返回格式 `{ code, message, data, timestamp }`，敏感操作必须记录审计日志。
- AI 服务调用超时 30s，必须以 SSE 流式返回；上线前接入阿里云内容安全进行敏感词过滤。

## 技术栈与强制规则

### 1️⃣ 移动端开发（App）
- 框架：React Native + Expo
- UI 库：React Native Paper（Material Design 3）
- 样式：NativeWind（Tailwind CSS for React Native）
- 状态管理：Zustand + React Query
- 强制规则：
  - ✅ 所有组件使用 TypeScript。
  - ✅ 样式统一以 NativeWind 类名描述（禁止内联 StyleSheet 覆盖规范）。
  - ✅ API 调用必须通过 React Query 封装（包含缓存、错误与重试策略）。

### 2️⃣ 后端接口（API）
- 框架：Nest.js
- 数据库：PostgreSQL + Prisma ORM
- 强制规则：
  - ✅ 统一返回格式如下（所有 2xx/4xx/5xx 均包裹）：
    ```json
    { "code": number, "message": string, "data": any, "timestamp": number }
    ```
  - ✅ 严格遵循 RESTful 资源建模与语义化 HTTP 方法。
  - ✅ 涉及权限、资金、隐私、模型参数等敏感操作必须记录审计日志（操作者、资源、参数摘要、结果、时间与 IP）。

### 3️⃣ AI 服务（AI Service）
- 框架：FastAPI（Python）
- LLM：通义千问（国内可访问）
- 编排：LangChain + LangGraph
- 向量数据库：Qdrant（可本地部署）
- 强制规则：
  - ✅ 单次 AI 调用超时 30 秒（网关层与业务层同时生效）。
  - ✅ 响应以 Server‑Sent Events（SSE）流式返回，前端需渐进式渲染。
  - ✅ 上线前与运行时均接入阿里云内容安全，完成敏感词/风险内容过滤与拦截。

## 设计系统与 MCP（Figma）集成
- 允许通过 MCP（Model Context Protocol）集成 Figma，用于：
  - 同步设计 Tokens（颜色/字号/圆角/密度/阴影）
  - 同步组件代码草稿（需经适配层接入本项目）
- 强制规则：
  - ✅ 任何 Figma 生成的组件必须经过“适配层”接入：TypeScript + NativeWind `className` + 与 React Native Paper MD3 主题变量对齐
  - ✅ 严禁在组件内部写死样式，必须通过 props 暴露 `variant/size/state` 并绑定主题 tokens
  - ✅ 禁止将用户个人信息或敏感业务数据通过 MCP/第三方 API 传出；仅允许设计资产与匿名化元数据
  - ✅ 对 MCP 调用设置合理超时与重试；缓存仅保存设计资产与 tokens 的“可公开快照”，不落盘敏感内容
  - ✅ 将 tokens 作为单一事实来源（SSOT），自动同步到 `tailwind.config.*` 与 Paper 主题；CI 校验 tokens 与主题一致性
- 质量门禁（CI）：
  - `className` 使用率与禁止内联 `StyleSheet` 规则
  - 组件必须通过 a11y/RTL 基线校验（`accessibilityRole/Label/testID`）
  - tokens → 主题映射一致性校验；不一致则阻断合并

## 国内合规要求（China Compliance）
- ✅ 使用国内云服务（阿里云/腾讯云），数据落地在中国境内可用区。
- ✅ 必须实现内容审核（阿里云内容安全），并对拦截策略与白名单进行版本化配置。
- ❌ 严禁使用或透传境外 AI 服务（如 OpenAI、Claude 等）。
- ℹ️ 允许使用境外设计协作平台（如 Figma）仅用于“设计资产管理与协作”，不得用于 AI 推理或传输用户敏感数据；若组织有更严格限制，需按流程申请例外。

## 日志与审计（Logging & Audit）
- 后端统一使用结构化日志；敏感操作记入不可篡改审计流水（含操作者、资源、参数摘要、结果、时间、来源 IP/UA、请求 ID）。
- AI 服务对被过滤/拦截的内容记录脱敏摘要与原因码，满足复核与合规留痕。

## 开发流程与质量门禁（Workflow & Gates）
- 代码评审必须核验：TypeScript 使用、NativeWind 规范、React Query 封装、RESTful 与返回格式、日志与审计、AI SSE 与超时、内容安全接入、云服务合规。
- 任一强制规则不满足，PR 不得合并。

## 治理（Governance）
- 本宪章高于团队其他实践文档；修改需经评审并附迁移方案与风险评估。
- 所有 CI/CD 流程需加入对上述强制规则的自动化校验（可逐步完善）。

**Version**: 1.0.0 | **Ratified**: 2025-10-22 | **Last Amended**: 2025-10-22
