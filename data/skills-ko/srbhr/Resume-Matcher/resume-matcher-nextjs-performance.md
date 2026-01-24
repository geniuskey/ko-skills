---
name: Next.js 15 성능
description: Next.js 15 핵심 성능 수정. React 컴포넌트 작성, 데이터 페칭, Server Actions, 번들 크기 최적화 시 사용하세요.
author: srbhr
repo_url: https://github.com/srbhr/Resume-Matcher
---

# Next.js 15 성능

## 핵심 규칙 (항상 적용)

### 워터폴
- 독립적인 fetch에는 `Promise.all()` 사용
- 느린 데이터는 `<Suspense>` 경계로 감싸기
- 필요한 분기에서만 `await` 지연

### 번들 크기
- barrel import 금지: `import X from 'lucide-react'` ❌
- 직접 import 사용: `import X from 'lucide-react/dist/esm/icons/x'` ✅
- 무거운 컴포넌트(에디터, 차트, PDF 뷰어)에 `next/dynamic` 사용
- `ssr: false`로 분석 도구 지연 로드

### Server Actions
- 미들웨어가 아닌 액션 내부에서 항상 인증 확인
- 변경 전 리소스 소유권 확인

### 프로덕션 빌드
- 사용자는 `npm run build && npm run start` 실행, `npm run dev` 아님
- Docker는 dev 모드가 아닌 standalone 출력 사용해야 함

## PR 전 빠른 확인

```
[ ] 독립 데이터에 대한 순차적 await 없음
[ ] 아이콘 직접 import
[ ] 무거운 컴포넌트는 next/dynamic 사용
[ ] Server Actions 내부에 인증 있음
[ ] 느린 fetch 주변에 Suspense 있음
```

## 일반적인 패턴

### 병렬 데이터 페칭
```typescript
// 나쁨 - 순차적
const users = await getUsers();
const posts = await getPosts();

// 좋음 - 병렬
const [users, posts] = await Promise.all([
  getUsers(),
  getPosts()
]);
```

### 동적 Import
```typescript
const HeavyEditor = dynamic(() => import('./Editor'), {
  ssr: false,
  loading: () => <Skeleton />
});
```
