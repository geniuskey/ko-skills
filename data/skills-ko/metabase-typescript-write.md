---
name: metabase-typescript-write
description: "Metabase 코딩 표준과 모범 사례를 따르는 TypeScript/JavaScript 코드 작성입니다. TS/JS 코드 개발 또는 리팩토링 시 사용합니다."
---

# Metabase TypeScript 개발

Metabase 규칙을 따르는 TypeScript/JavaScript 작성입니다.

## 개발 워크플로우

1. 요구사항 이해
2. 코드베이스의 기존 패턴 검토
3. 타입 정의 먼저 작성
4. 적절한 오류 처리로 구현
5. 테스트 추가
6. Public API 문서화

## TypeScript 모범 사례

### 타입 정의
```typescript
// 객체 모양에는 인터페이스 선호
interface User {
  id: string;
  name: string;
  email: string;
}

// 유니온과 복잡한 타입에는 type 사용
type Status = 'pending' | 'active' | 'inactive';
```

### `any` 피하기
```typescript
// 나쁨
function process(data: any) { ... }

// 좋음
function process<T>(data: T) { ... }
```

### Null 안전성
```typescript
// 옵셔널 체이닝 사용
const name = user?.profile?.name;

// null 병합 연산자 사용
const value = input ?? defaultValue;
```

## 코드 구성

| 요소 | 위치 |
|------|------|
| 타입 | `types/` 디렉토리 |
| 컴포넌트 | 기능별 `components/` |
| 유틸리티 | `lib/` 또는 `utils/` |
| API 호출 | `services/` |

## 테스팅

- 구현과 함께 테스트 작성
- 엣지 케이스 커버
- 외부 의존성 모킹
- 설명적인 테스트 이름 사용
