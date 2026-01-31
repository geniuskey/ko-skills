---
name: Slidev Best Practices
description: "Create and present web-based slides for developers using Markdown, Vue components, code highlighting, and animations."
tags:
  - Slidev
  - Presentation
  - Markdown
  - Vue
---

# Slidev - Presentation Slides for Developers

Web-based slides maker built on Vite, Vue, and Markdown.

## When to Use

- Technical presentations with live code examples
- Syntax-highlighted code snippets with animations
- Interactive demos (Monaco editor, runnable code)
- Mathematical equations (LaTeX) or diagrams (Mermaid, PlantUML)
- Record presentations with presenter notes
- Export to PDF, PPTX, or host as SPA

## Quick Start

```bash
pnpm create slidev    # Create project
pnpm run dev          # Start dev server
pnpm run export       # Export to PDF
```

## Basic Syntax

```md
---
theme: default
title: My Presentation
---

# First Slide

Content here

---

# Second Slide

- Point 1
- Point 2

---
layout: center
---

# Centered Content
```

## Code Blocks

```md
# Code Example

​```ts {2-3|5}
function hello() {
  const msg = 'Hello'
  console.log(msg)

  return msg
}
​```
```

- `{2-3|5}` - Line highlighting with click steps
- `{monaco}` - Live editor
- `{monaco-run}` - Runnable code

## Animations

```md
<v-click>

This appears on click

</v-click>

<v-clicks>

- Item 1
- Item 2
- Item 3

</v-clicks>
```

## Layouts

- `default` - Standard layout
- `center` - Centered content
- `cover` - Title slide
- `two-cols` - Two columns
- `image-right` / `image-left` - Image layouts

## Vue Components

```md
<Counter :count="10" />

<script setup>
import Counter from './Counter.vue'
</script>
```

## Export

```bash
slidev export              # PDF
slidev export --format pptx # PowerPoint
slidev build               # SPA
```
