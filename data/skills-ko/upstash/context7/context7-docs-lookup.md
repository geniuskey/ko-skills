---
name: context7-docs-lookup
description: "Context7 MCP를 사용하여 라이브러리, 프레임워크, API의 최신 문서를 가져옵니다. 특정 라이브러리의 설정, 구성, API 질문에 답할 때 훈련 데이터 대신 사용합니다."
---

# Context7 문서 조회

훈련 데이터에 의존하지 않고 라이브러리, 프레임워크, API의 최신 문서를 가져옵니다.

## 사용 시점

사용자가 다음에 대해 질문할 때 활성화:
- 설정/구성 ("Next.js 미들웨어는 어떻게 구성하나요?")
- 라이브러리 관련 코드 ("Prisma 쿼리를 작성해줘...")
- API 참조 ("Supabase 인증 메서드는 뭐가 있나요?")
- 특정 프레임워크 (React, Vue, Svelte, Express, Tailwind 등)

## 워크플로우

### 1단계: 라이브러리 식별
```
resolve-library-id(
  libraryName: "질문에 나온 라이브러리",
  query: "사용자의 전체 질문"
)
```

### 2단계: 최적 매치 선택
다음을 기준으로 결과에서 선택:
- 이름 정확도
- 벤치마크 점수 (높을수록 문서 품질 좋음)
- 언급된 경우 버전 특정성

### 3단계: 문서 검색
```
query-docs(
  libraryId: "선택된-라이브러리-id",
  query: "사용자의 구체적 질문"
)
```

### 4단계: 최신 정보로 응답
- 가져온 문서 내용 반영
- 관련 코드 예제 포함
- 해당 시 라이브러리 버전 참조

## 핵심 원칙

### 구체성이 중요
최적의 결과를 위해 사용자 질문 전체를 전달.

### 버전 요청 존중
사용자가 버전을 지정하면 해당 라이브러리 ID 사용.

### 공식 소스 우선
여러 옵션이 있을 때 커뮤니티 대안보다 기본 패키지 선택.

## 지원 라이브러리

문서가 제공되는 일반적인 라이브러리:
- React, Vue, Svelte, Angular
- Next.js, Nuxt, SvelteKit
- Express, Fastify, Hono
- Prisma, Drizzle, TypeORM
- Tailwind CSS, shadcn/ui
- Supabase, Firebase
- 그 외 다수...
