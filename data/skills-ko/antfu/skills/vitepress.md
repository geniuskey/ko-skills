---
name: VitePress 모범 사례
description: "Vite와 Vue 기반의 VitePress 정적 사이트 생성기. 문서화 사이트 구축이나 Vue 컴포넌트가 포함된 마크다운 작성 시 사용."
tags:
  - VitePress
  - 문서화
  - Vite
  - Vue
---

# VitePress 모범 사례

VitePress는 문서, 블로그, 마케팅 사이트를 위한 Vite와 Vue 3 기반의 정적 사이트 생성기(SSG)입니다.

> VitePress 1.x 기반

## 주요 특징

- `.md` 파일로 파일 기반 라우팅
- 마크다운에서 직접 Vue 컴포넌트 사용
- 빠른 HMR로 즉시 업데이트 (<100ms)
- 문서화에 최적화된 기본 테마
- 내장 검색 (로컬 또는 Algolia)

## 빠른 시작

```bash
pnpm add -D vitepress
pnpm vitepress init
pnpm run docs:dev
```

## 프로젝트 구조

```
docs/
├── .vitepress/
│   ├── config.ts      # 사이트 설정
│   └── theme/         # 테마 커스터마이징
├── index.md           # 홈 페이지
├── guide/
│   └── getting-started.md
└── public/            # 정적 에셋
```

## 설정

```ts
// .vitepress/config.ts
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '내 문서',
  description: '문서화 사이트',
  themeConfig: {
    nav: [
      { text: '가이드', link: '/guide/' }
    ],
    sidebar: [
      {
        text: '가이드',
        items: [
          { text: '시작하기', link: '/guide/getting-started' }
        ]
      }
    ]
  }
})
```

## 마크다운 기능

### 프론트매터

```md
---
title: 페이지 제목
description: 페이지 설명
---
```

### 코드 블록

```md
​```ts{2-3}
const a = 1
const b = 2  // 하이라이트
const c = 3  // 하이라이트
​```
```

### 커스텀 컨테이너

```md
::: info
정보 박스입니다.
:::

::: warning
경고입니다.
:::

::: danger
위험합니다.
:::
```

### 마크다운에서 Vue

```md
# Hello {{ 1 + 1 }}

<script setup>
import CustomComponent from './CustomComponent.vue'
</script>

<CustomComponent />
```

## CLI 명령어

```bash
vitepress dev docs     # 개발
vitepress build docs   # 프로덕션 빌드
vitepress preview docs # 빌드 미리보기
```
