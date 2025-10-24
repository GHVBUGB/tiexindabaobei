# Implementation Plan: Yuexi AI 成长陪伴

**Branch**: `001-yuexi-product-spec` | **Date**: 2025-10-22 | **Spec**: specs/001-yuexi-product-spec/spec.md
**Input**: Feature specification from `/specs/001-yuexi-product-spec/spec.md`

## Summary

以“成长提升”为目标的移动端应用：前端采用 React Native + Expo（Paper MD3 + NativeWind + Zustand/React Query v5 + Expo Router），后端 Nest.js + PostgreSQL + Prisma + Redis + 阿里云 OSS，AI 服务层 FastAPI + LangChain/LangGraph + Qdrant，LLM 使用国内可用（智谱/Kimi/DeepSeek），全链路 30s 超时与 SSE 流式输出，并接入阿里云内容安全。

## Technical Context

**Language/Version**: TypeScript 5.x（App/Backend），Node.js 20.x（Backend），Python 3.11（AI Service）  
**Primary Dependencies**: 
- Mobile: React Native + Expo SDK 51，React Native Paper (MD3)，NativeWind，Zustand，@tanstack/react-query v5，Expo Router  
- Backend: Nest.js 10.x，Prisma ORM，Swagger/OpenAPI，ioredis，@nestjs/terminus  
- AI: FastAPI，LangChain + LangGraph，Qdrant Client，Zhipu/Kimi/DeepSeek SDK，火山引擎 ASR/TTS  
- Infra: Nginx（SSE/WebSocket 代理），Docker Compose，阿里云 OSS  
**Storage**: PostgreSQL 15（主存储），Redis 7（缓存），阿里云 OSS（对象存储），Qdrant（向量库）  
**Testing**: 
- Mobile: Jest + React Native Testing Library  
- Backend: Jest（e2e + unit），Supertest（API）  
- AI: pytest（服务层/路由），契约测试（SSE/JSON shape）  
**Target Platform**: iOS/Android（Expo），Linux（API/AI/Qdrant/Redis/Postgres/Nginx）  
**Project Type**: Mobile + Backend API + AI Service  
**Performance Goals**: SSE 首字节 < 1.5s；95p 对话响应 < 6s；上传/索引构建队列化（可观测）  
**Constraints**: 国内云（阿里/腾）；禁止境外 AI；AI 超时 30s；统一返回 `{ code, message, data, timestamp }`；敏感操作审计；SSE 流式输出；内容安全必接入  
**Scale/Scope**: 首批 10k DAU 可扩展；公域智能体/剧本热门榜单高读少写，SSE/WS 并发数百级

## Constitution Check

- 移动端：TypeScript 强制、NativeWind `className`、API 统一经 React Query → Pass  
- 后端：RESTful + 统一返回 `{ code, message, data, timestamp }` + 审计敏感操作 → Pass  
- AI：国内模型（智谱/Kimi/DeepSeek）且 30s 超时 + SSE 流式 + 阿里云内容安全 → Pass  
- 合规：云服务使用阿里云/腾讯云；Figma 仅限设计资产，不传敏感数据 → Pass  
- MCP/Figma：组件需经类型化适配层接入（TS + NativeWind + MD3 主题对齐）→ Pass

## Project Structure

### Documentation (this feature)
```text
specs/001-yuexi-product-spec/
├── spec.md
├── plan.md
├── research.md          # Phase 0（后续生成）
├── data-model.md        # Phase 1（后续生成）
├── quickstart.md        # Phase 1（后续生成）
└── contracts/           # Phase 1（后续生成）
```

### Source Code (repository root)
```text
backend/                  # Nest.js 10
├── src/
│   ├── agents/
│   ├── scripts/
│   ├── chat/
│   ├── knowledge/
│   ├── common/
│   └── main.ts
├── prisma/
│   ├── schema.prisma
│   └── migrations/
└── test/

ai-service/               # FastAPI 3.11 + LangChain/LangGraph + Qdrant
├── routers/
│   ├── chat.py          # /chat/stream (SSE)
│   ├── images.py        # /images/generate-avatar
│   ├── tts.py           # /tts
│   └── voice_call.py    # /voice-call (WebSocket)
├── services/
│   ├── chat.py
│   ├── knowledge.py
│   ├── image_generation.py
│   ├── ocr.py
│   └── tts.py
└── tests/

app/                      # React Native + Expo 51（已存在项目根为 yuexi-app）
├── app/                  # Expo Router routes
├── components/
├── hooks/
├── services/
└── state/

infra/
├── docker-compose.yml
└── nginx/
    └── default.conf
```

**Structure Decision**: 采用“Mobile + API + AI Service + Infra”四分结构；文档位于 `specs/001-yuexi-product-spec/`。

## Complexity Tracking

无违反宪章的新增复杂度需解释。
