---
name: Vite 모범 사례
description: "Vite 빌드 도구 설정, 플러그인 API, SSR 및 모던 프론트엔드 개발. Vite 프로젝트 작업 시 사용."
tags:
  - Vite
  - 빌드
  - Frontend
---

# Vite 모범 사례

> Vite 8 기반 (Rolldown 기반). Rolldown 번들러와 Oxc 트랜스포머 사용.

Vite는 빠른 개발 서버(네이티브 ESM + HMR)와 최적화된 프로덕션 빌드를 제공하는 차세대 프론트엔드 빌드 도구입니다.

## 권장 사항

- TypeScript 사용: `vite.config.ts` 선호
- 항상 ESM 사용, CommonJS 피하기

## CLI 명령어

```bash
vite              # 개발 서버 시작
vite build        # 프로덕션 빌드
vite preview      # 프로덕션 빌드 미리보기
vite build --ssr  # SSR 빌드
```

## 일반적인 설정

```ts
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [],
  resolve: { alias: { '@': '/src' } },
  server: { port: 3000, proxy: { '/api': 'http://localhost:8080' } },
  build: { target: 'esnext', outDir: 'dist' },
})
```

## 핵심 주제

| 주제 | 설명 |
|------|------|
| 설정 | `vite.config.ts`, `defineConfig`, 조건부 설정, `loadEnv` |
| 기능 | `import.meta.glob`, 에셋 쿼리 (`?raw`, `?url`), `import.meta.env`, HMR API |
| 플러그인 API | Vite 전용 훅, 가상 모듈, 플러그인 순서 |
| 빌드 & SSR | 라이브러리 모드, SSR 미들웨어 모드, `ssrLoadModule`, JavaScript API |

## 공식 플러그인

- `@vitejs/plugin-vue` - Vue 3 SFC 지원
- `@vitejs/plugin-vue-jsx` - Vue 3 JSX
- `@vitejs/plugin-react` - Oxc/Babel을 사용한 React
- `@vitejs/plugin-react-swc` - SWC를 사용한 React
- `@vitejs/plugin-legacy` - 레거시 브라우저 지원
