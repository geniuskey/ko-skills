---
name: metabase-analytics-events
description: "Metabase 프론트엔드에 제품 분석 이벤트 추가 가이드입니다. 타입이 지정된 이벤트 스키마를 통해 Snowplow 분석으로 사용자 상호작용을 추적할 때 사용합니다."
---

# Metabase 분석 이벤트

Metabase 프론트엔드에서 사용자 상호작용을 추적하기 위한 Snowplow 분석 이벤트 추가입니다.

## 핵심 원칙

모든 이벤트는 사용 전 TypeScript 타입으로 정의해야 합니다.

## 주요 파일

| 파일 | 용도 |
|------|------|
| `frontend/src/metabase-types/analytics/event.ts` | 이벤트 타입 정의 |
| `frontend/src/metabase-types/analytics/schema.ts` | 스키마 레지스트리 |
| `frontend/src/metabase/lib/analytics.ts` | 추적 유틸리티 |
| 기능별 `analytics.ts` 파일 | 기능별 래퍼 |

## SimpleEventSchema 필드

```typescript
interface SimpleEventSchema {
  event: string;           // 필수: 이벤트 이름
  target_id?: string;      // 선택: 대상 식별자
  triggered_from?: string; // 선택: 트리거 위치
  duration_ms?: number;    // 선택: 작업 지속시간
  result?: string;         // 선택: 성공/실패
  event_detail?: string;   // 선택: 추가 컨텍스트
}
```

## 명명 규칙

| 요소 | 규칙 | 예시 |
|------|------|------|
| 이벤트 이름 | snake_case | `dashboard_viewed` |
| 타입 정의 | PascalCase + Event | `DashboardViewedEvent` |
| 추적 함수 | camelCase + track | `trackDashboardViewed` |

## 구현 단계

1. `event.ts`에 이벤트 타입 정의
2. 스키마 레지스트리에 추가
3. 추적 함수 생성
4. 컴포넌트에서 호출

## 핵심 제약사항

- SimpleEventSchema 외 커스텀 필드 금지
- PII 또는 민감한 데이터 추적 금지
- 성공과 실패 결과 모두 로깅
- 기능별 추적은 전용 `analytics.ts` 파일에
- 타입 정의는 중앙에서 통합
