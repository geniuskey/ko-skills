---
name: dify-orpc-contract-first
description: "Dify 프론트엔드에서 계약 우선 API 패턴 구현 가이드입니다. API 계약 정의, 타입 안전 서비스 훅 생성, oRPC로 새 엔드포인트 통합 시 사용합니다."
---

# oRPC 계약 우선 개발

Dify 프론트엔드 아키텍처를 위한 계약 우선 API 패턴입니다.

## 디렉토리 구조

```
web/contract/
├── base.ts                    # 기본 설정
└── console/
    ├── system/               # 시스템 작업
    └── billing/              # 빌링 작업
```

## 구현 워크플로우

### 1. 계약 정의

```typescript
// web/contract/console/domain/operations.ts
import { contract } from '../base'

export const getItem = contract.route({
  path: '/api/items/{id}',
  method: 'GET',
  input: { params: { id: string } },
  output: ItemSchema
})
```

### 2. 라우터 등록

```typescript
// web/contract/console/router.ts
import { getItem } from './domain/operations'

export const consoleRouter = router({
  items: {
    get: getItem
  }
})
```

### 3. 서비스 훅 생성

```typescript
// web/services/items.ts
import { useQuery } from '@tanstack/react-query'
import { client } from './client'

export function useItem(id: string) {
  return useQuery({
    queryKey: ['items', id],
    queryFn: () => client.items.get({ params: { id } })
  })
}
```

## 핵심 제약사항

| 규칙 | 예시 |
|------|------|
| 입력 구조 | `{ params, query?, body? }` |
| 경로 매개변수 | 대괄호 표기: `{paramName}` |
| 임포트 | 직접 파일 임포트만 |
| 배럴 익스포트 금지 | 특정 파일에서 임포트 |
| 라우터 구성 | API 접두사 미러링 |

## 타입 안전성

계약은 엔드투엔드 타입 안전성을 제공:
- 요청 매개변수 컴파일 타임 검증
- 응답 타입 자동 추론
- 모든 API 작업에 IDE 자동완성
