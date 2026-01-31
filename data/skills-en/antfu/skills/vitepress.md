---
name: VitePress Best Practices
description: "VitePress static site generator powered by Vite and Vue. Use when building documentation sites or writing Markdown with Vue components."
tags:
  - VitePress
  - Documentation
  - Vite
  - Vue
---

# VitePress Best Practices

VitePress is a Static Site Generator (SSG) built on Vite and Vue 3 for documentation, blogs, and marketing sites.

> Based on VitePress 1.x

## Key Features

- File-based routing with `.md` files
- Vue components work directly in Markdown
- Fast HMR with instant updates (<100ms)
- Default theme optimized for documentation
- Built-in search (local or Algolia)

## Quick Start

```bash
pnpm add -D vitepress
pnpm vitepress init
pnpm run docs:dev
```

## Project Structure

```
docs/
├── .vitepress/
│   ├── config.ts      # Site configuration
│   └── theme/         # Theme customization
├── index.md           # Home page
├── guide/
│   └── getting-started.md
└── public/            # Static assets
```

## Configuration

```ts
// .vitepress/config.ts
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'My Docs',
  description: 'Documentation site',
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/' }
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting Started', link: '/guide/getting-started' }
        ]
      }
    ]
  }
})
```

## Markdown Features

### Frontmatter

```md
---
title: Page Title
description: Page description
---
```

### Code Blocks

```md
​```ts{2-3}
const a = 1
const b = 2  // highlighted
const c = 3  // highlighted
​```
```

### Custom Containers

```md
::: info
This is an info box.
:::

::: warning
This is a warning.
:::

::: danger
This is dangerous.
:::
```

### Vue in Markdown

```md
# Hello {{ 1 + 1 }}

<script setup>
import CustomComponent from './CustomComponent.vue'
</script>

<CustomComponent />
```

## CLI Commands

```bash
vitepress dev docs     # Development
vitepress build docs   # Production build
vitepress preview docs # Preview build
```
