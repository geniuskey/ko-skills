---
name: Vite Best Practices
description: "Vite build tool configuration, plugin API, SSR, and modern frontend development. Use when working with Vite projects."
tags:
  - Vite
  - Build
  - Frontend
---

# Vite Best Practices

> Based on Vite 8 (Rolldown-powered). Uses Rolldown bundler and Oxc transformer.

Vite is a next-generation frontend build tool with fast dev server (native ESM + HMR) and optimized production builds.

## Preferences

- Use TypeScript: prefer `vite.config.ts`
- Always use ESM, avoid CommonJS

## CLI Commands

```bash
vite              # Start dev server
vite build        # Production build
vite preview      # Preview production build
vite build --ssr  # SSR build
```

## Common Config

```ts
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [],
  resolve: { alias: { '@': '/src' } },
  server: { port: 3000, proxy: { '/api': 'http://localhost:8080' } },
  build: { target: 'esnext', outDir: 'dist' },
})
```

## Core Topics

| Topic | Description |
|-------|-------------|
| Configuration | `vite.config.ts`, `defineConfig`, conditional configs, `loadEnv` |
| Features | `import.meta.glob`, asset queries (`?raw`, `?url`), `import.meta.env`, HMR API |
| Plugin API | Vite-specific hooks, virtual modules, plugin ordering |
| Build & SSR | Library mode, SSR middleware mode, `ssrLoadModule`, JavaScript API |

## Official Plugins

- `@vitejs/plugin-vue` - Vue 3 SFC support
- `@vitejs/plugin-vue-jsx` - Vue 3 JSX
- `@vitejs/plugin-react` - React with Oxc/Babel
- `@vitejs/plugin-react-swc` - React with SWC
- `@vitejs/plugin-legacy` - Legacy browser support
