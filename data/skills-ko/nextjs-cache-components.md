---
name: nextjs-cache-components
description: "Next.js Cache Components 및 Partial Prerendering (PPR) 구현 가이드입니다. 정적 HTML 셸과 동적 스트리밍 콘텐츠를 혼합하여 최적의 성능을 구현합니다. cacheComponents: true가 설정된 경우 사용합니다."
---

# Next.js Cache Components

Partial Prerendering (PPR)을 사용하여 정적 HTML 셸과 동적 스트리밍 콘텐츠를 혼합하여 고성능 페이지를 만듭니다.

## 주요 API

| API | 용도 |
|-----|------|
| `'use cache'` | 파일, 컴포넌트 또는 함수 수준에서 코드를 캐시 가능하게 표시 |
| `cacheLife()` | 사전 정의된 프로필 또는 커스텀 설정으로 캐시 기간 제어 |
| `cacheTag()` | 타겟 무효화를 위해 캐시된 데이터에 태그 지정 |
| `updateTag()` | 즉시 캐시 무효화 (read-your-own-writes) |
| `revalidateTag()` | 백그라운드 재검증 (stale-while-revalidate) |

## 기본 패턴

```tsx
import { cacheLife, cacheTag } from 'next/cache'

async function CachedData({ id }: { id: string }) {
  'use cache'
  cacheTag('data', `data-${id}`)
  cacheLife('hours')

  return await db.data.findUnique({ where: { id } })
}

export default function Page() {
  return (
    <>
      <StaticHeader />
      <CachedData id="123" />
      <Suspense fallback={<Skeleton />}>
        <DynamicUserContent />
      </Suspense>
    </>
  )
}
```

## 캐시 수명 프로필

| 프로필 | stale | revalidate | expire |
|--------|-------|------------|--------|
| `'seconds'` | 30 | 1 | 60 |
| `'minutes'` | 300 | 60 | 3600 |
| `'hours'` | 300 | 3600 | 86400 |
| `'days'` | 300 | 86400 | 604800 |
| `'weeks'` | 300 | 604800 | 2592000 |
| `'max'` | 300 | 2592000 | 31536000 |

## 무효화: updateTag vs revalidateTag

| 시나리오 | 사용 | 이유 |
|----------|------|------|
| 사용자가 게시물 생성 | `updateTag()` | 사용자가 즉시 게시물을 봐야 함 |
| 사용자가 프로필 업데이트 | `updateTag()` | Read-your-own-writes 시맨틱 |
| 관리자가 콘텐츠 게시 | `revalidateTag()` | 다른 사용자는 잠시 오래된 데이터 봐도 됨 |
| 백그라운드 동기화 작업 | `revalidateTag()` | 결과를 기다리는 사용자 없음 |

```tsx
'use server'
import { updateTag, revalidateTag } from 'next/cache'

// 사용자 액션 - 즉시
export async function createPost(data: FormData) {
  await db.posts.create({ data })
  updateTag('posts') // 사용자가 즉시 게시물 확인
}

// 관리자 액션 - 백그라운드
export async function publishContent() {
  await db.content.publish()
  revalidateTag('content', 'hours') // 최종 일관성 OK
}
```

## 캐시 지시문 변형

| 지시문 | 캐시 저장소 | 사용 사례 |
|--------|------------|----------|
| `'use cache'` | 로컬 + 원격 | 대부분의 캐시 데이터 |
| `'use cache: remote'` | 원격만 | 전역으로 공유할 무거운 계산 |

## 'use cache' 규칙

1. **비동기 필수** - 모든 캐시 함수는 Promise를 반환해야 함
2. **첫 번째 문장** - 함수 본문의 첫 번째 문장이어야 함
3. **런타임 API 불가** - `cookies()`, `headers()` 직접 호출 불가
4. **직렬화 가능한 인자** - 모든 인자는 직렬화 가능해야 함
5. **직렬화 가능한 반환** - 직렬화 가능한 데이터를 반환해야 함

## 동적 임계값

`expire < 300`초인 캐시 항목은 동적으로 처리됩니다:

```tsx
// 동적 (expire=60 < 300) - 요청 시 스트리밍
async function RealtimePrice() {
  'use cache'
  cacheLife('seconds')
  return await fetchPrice()
}

// 정적 (expire=3600 >= 300) - PPR 셸에 포함
async function ProductDetails() {
  'use cache'
  cacheLife('minutes')
  return await fetchProduct()
}
```

## 설정

```typescript
// next.config.ts
const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: {
    'blog-posts': {
      stale: 300,
      revalidate: 3600,
      expire: 86400,
    },
  },
}
```

## 레거시에서 마이그레이션

| 이전 패턴 | 새 패턴 |
|----------|---------|
| `export const revalidate = 60` | `'use cache'` 내 `cacheLife({ revalidate: 60 })` |
| `export const dynamic = 'force-static'` | 데이터 페칭에 `'use cache'` 사용 |
| `export const dynamic = 'force-dynamic'` | 캐시 없이 `<Suspense>`로 감싸기 |
