---
name: nextjs-cache-components
description: "Guidance for implementing Next.js Cache Components and Partial Prerendering (PPR). Enables mixing static HTML shells with dynamic streaming content for optimal performance. Use when cacheComponents: true is configured."
---

# Next.js Cache Components

Creates performant pages by mixing static HTML shells with dynamic streaming content using Partial Prerendering (PPR).

## Key APIs

| API | Purpose |
|-----|---------|
| `'use cache'` | Marks code as cacheable at file, component, or function level |
| `cacheLife()` | Controls cache duration using predefined profiles or custom configs |
| `cacheTag()` | Tags cached data for targeted invalidation |
| `updateTag()` | Immediate cache invalidation (read-your-own-writes) |
| `revalidateTag()` | Background revalidation (stale-while-revalidate) |

## Basic Pattern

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

## Cache Life Profiles

| Profile | stale | revalidate | expire |
|---------|-------|------------|--------|
| `'seconds'` | 30 | 1 | 60 |
| `'minutes'` | 300 | 60 | 3600 |
| `'hours'` | 300 | 3600 | 86400 |
| `'days'` | 300 | 86400 | 604800 |
| `'weeks'` | 300 | 604800 | 2592000 |
| `'max'` | 300 | 2592000 | 31536000 |

## Invalidation: updateTag vs revalidateTag

| Scenario | Use | Why |
|----------|-----|-----|
| User creates a post | `updateTag()` | User expects to see their post immediately |
| User updates profile | `updateTag()` | Read-your-own-writes semantics |
| Admin publishes content | `revalidateTag()` | Other users can see stale briefly |
| Background sync job | `revalidateTag()` | No user waiting for result |

```tsx
'use server'
import { updateTag, revalidateTag } from 'next/cache'

// User action - immediate
export async function createPost(data: FormData) {
  await db.posts.create({ data })
  updateTag('posts') // User sees their post immediately
}

// Admin action - background
export async function publishContent() {
  await db.content.publish()
  revalidateTag('content', 'hours') // Eventual consistency OK
}
```

## Cache Directive Variants

| Directive | Cache Storage | Use Case |
|-----------|--------------|----------|
| `'use cache'` | Local + Remote | Most cached data |
| `'use cache: remote'` | Remote only | Heavy computations to share globally |

## Rules for 'use cache'

1. **Must be async** - All cached functions must return a Promise
2. **First statement** - Must be the first statement in function body
3. **No runtime APIs** - Cannot call `cookies()`, `headers()` directly
4. **Serializable args** - All arguments must be serializable
5. **Serializable returns** - Must return serializable data

## Dynamic Threshold

Cache entries with `expire < 300` seconds are treated as dynamic:

```tsx
// DYNAMIC (expire=60 < 300) - streams at request time
async function RealtimePrice() {
  'use cache'
  cacheLife('seconds')
  return await fetchPrice()
}

// STATIC (expire=3600 >= 300) - included in PPR shell
async function ProductDetails() {
  'use cache'
  cacheLife('minutes')
  return await fetchProduct()
}
```

## Configuration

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

## Migration from Legacy

| Old Pattern | New Pattern |
|-------------|-------------|
| `export const revalidate = 60` | `cacheLife({ revalidate: 60 })` in `'use cache'` |
| `export const dynamic = 'force-static'` | Use `'use cache'` on data fetching |
| `export const dynamic = 'force-dynamic'` | Wrap in `<Suspense>` without cache |
