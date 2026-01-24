---
name: 코드베이스 네비게이터
description: Resume Matcher 코드베이스 안내. 코드 탐색, 파일 찾기, 프로젝트 구조 이해 시 가장 먼저 사용하세요.
author: srbhr
repo_url: https://github.com/srbhr/Resume-Matcher
---

# Resume Matcher 네비게이터

## 코드 검색 전:

1. 백엔드 구조는 `docs/agent/architecture/backend-architecture.md` 읽기
2. 프론트엔드 구조는 `docs/agent/architecture/frontend-architecture.md` 읽기
3. 엔드포인트 매핑은 `docs/agent/apis/api-flow-maps.md` 확인

## 빠른 경로:

- **백엔드 라우터**: `apps/backend/app/routers/`
- **프론트엔드 페이지**: `apps/frontend/app/`
- **디자인 스펙**: `docs/agent/design/`

## 아키텍처 개요

### 백엔드 (FastAPI)
- `apps/backend/app/` - 메인 애플리케이션
- `apps/backend/app/routers/` - API 라우트
- `apps/backend/app/models/` - 데이터베이스 모델
- `apps/backend/app/services/` - 비즈니스 로직

### 프론트엔드 (Next.js)
- `apps/frontend/app/` - App router 페이지
- `apps/frontend/components/` - React 컴포넌트
- `apps/frontend/lib/` - 유틸리티 및 헬퍼

### 공유
- `docs/agent/` - 에이전트 문서
- `docs/agent/design/` - 디자인 시스템 스펙
- `docs/agent/architecture/` - 아키텍처 문서
