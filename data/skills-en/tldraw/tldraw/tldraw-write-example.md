---
name: tldraw-write-example
description: "Create examples for tldraw SDK demonstrating specific capabilities. Follow folder structure, naming conventions, and component patterns."
---

# tldraw Example Writing Guide

Create examples for the tldraw SDK repository.

## Folder Structure

```
apps/examples/src/examples/
└── custom-canvas/
    ├── README.md           # Metadata
    ├── CustomCanvasExample.tsx  # Component
    └── styles.css          # Optional
```

## Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Folders | kebab-case | `custom-canvas` |
| Components | PascalCase + Example | `CustomCanvasExample.tsx` |
| CSS files | kebab-case | `custom-canvas.css` |

## README Frontmatter

```yaml
---
title: Custom Canvas
component: ./CustomCanvasExample.tsx
category: configuration
priority: 3
keywords: [canvas, custom, setup]
---
```

## Valid Categories

- getting-started
- configuration
- editor-api
- ui
- layout
- events
- shapes/tools
- collaboration
- data/assets
- use-cases

## Component Implementation

```tsx
import 'tldraw/tldraw.css'

export default function CustomCanvasExample() {
  return (
    <div className="tldraw__editor">
      <Tldraw />
    </div>
  )
}
```

## Best Practices

- Keep demonstrations minimal and focused
- Use `TldrawUiButton` for control panels
- Separate styles into CSS files
- Use footnote-style numbered comments
- Import `tldraw/tldraw.css` for styles
- Must have default export
