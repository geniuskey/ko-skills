---
name: Pinia Best Practices
description: "Pinia official Vue state management library, type-safe and extensible. Use when defining stores in Vue apps."
tags:
  - Pinia
  - Vue
  - State Management
---

# Pinia Best Practices

Pinia is the official state management library for Vue, designed to be intuitive and type-safe. It supports both Options API and Composition API styles.

> Based on Pinia v3.x

## Key Recommendations

- **Prefer Setup Stores** for complex logic, composables, and watchers
- **Use `storeToRefs()`** when destructuring state/getters to preserve reactivity
- **Actions can be destructured directly** - they're bound to the store
- **Call stores inside functions** not at module scope, especially for SSR
- **Add HMR support** to each store for better development experience
- **Use `@pinia/testing`** for component tests with mocked stores

## Core Topics

| Topic | Description |
|-------|-------------|
| Stores | Defining stores, state, getters, actions, storeToRefs, subscriptions |
| Plugins | Extend stores with custom properties, state, and behavior |
| Composables | Using Vue composables within stores (VueUse, etc.) |
| Composing Stores | Store-to-store communication, avoiding circular dependencies |

## Best Practices

| Topic | Description |
|-------|-------------|
| Testing | Unit testing with @pinia/testing, mocking, stubbing |
| Outside Components | Using stores in navigation guards, plugins, middlewares |

## Advanced

- **SSR**: Server-side rendering, state hydration
- **Nuxt**: Nuxt integration, auto-imports, SSR best practices
- **HMR**: Hot module replacement for development

## Example Store

```ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)

  function increment() {
    count.value++
  }

  return { count, doubleCount, increment }
})
```
