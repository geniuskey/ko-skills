---
name: Nuxt Best Practices
description: "Nuxt full-stack Vue framework with SSR, auto-imports, and file-based routing. Use when working with Nuxt apps."
tags:
  - Nuxt
  - Vue
  - SSR
  - Full-stack
---

# Nuxt Best Practices

Nuxt is a full-stack Vue framework that provides server-side rendering, file-based routing, auto-imports, and a powerful module system. It uses Nitro as its server engine.

> Based on Nuxt 3.x

## Core Concepts

| Topic | Description |
|-------|-------------|
| Directory Structure | Project folder structure, conventions, file organization |
| Configuration | nuxt.config.ts, app.config.ts, runtime config, environment variables |
| Routing | File-based routing, dynamic routes, navigation, middleware, layouts |
| Data Fetching | useFetch, useAsyncData, $fetch, caching, refresh |
| Modules | Creating and using Nuxt modules, Nuxt Kit utilities |
| Deployment | Platform-agnostic deployment with Nitro |

## Features

- **Composables Auto-imports**: Vue APIs, Nuxt composables, custom composables
- **Components Auto-imports**: Component naming, lazy loading, hydration strategies
- **Built-in Components**: NuxtLink, NuxtPage, NuxtLayout, ClientOnly
- **State Management**: useState composable, SSR-friendly state, Pinia integration
- **Server Routes**: API routes, server middleware, Nitro server engine

## Rendering Modes

- Universal (SSR)
- Client-side (SPA)
- Hybrid rendering
- Route rules

## Best Practices

- **Data Fetching Patterns**: Efficient fetching, caching, parallel requests, error handling
- **SSR & Hydration**: Avoiding context leaks, hydration mismatches, composable patterns

## Advanced

- **Layers**: Extending applications with reusable layers
- **Lifecycle Hooks**: Build-time, runtime, and server hooks
- **Module Authoring**: Creating publishable Nuxt modules with Nuxt Kit
