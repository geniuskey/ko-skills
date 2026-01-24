---
name: resume-matcher-tailwind-patterns
description: Production-ready Tailwind CSS patterns for common website components including responsive layouts, cards, navigation, forms, and typography.
author: srbhr
repo_url: https://github.com/srbhr/Resume-Matcher
---

# Tailwind CSS Component Patterns

## Essential Patterns

```tsx
// Section Container
<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">

// Card Base
<div className="bg-card text-card-foreground rounded-lg border border-border p-6">

// Button Primary
<button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">

// Responsive Grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

## Spacing Scale

| Usage | Classes | Output |
|-------|---------|--------|
| Tight spacing | `gap-2 p-2` | 8px |
| Standard | `gap-4 p-4` | 16px |
| Comfortable | `gap-6 p-6` | 24px |
| Loose | `gap-8 p-8` | 32px |
| Section spacing | `py-16 sm:py-24` | 64px/96px |

## Responsive Breakpoints

| Breakpoint | Min Width | Example |
|------------|-----------|---------|
| Base | 0px | `text-base` |
| sm | 640px | `sm:text-lg` |
| md | 768px | `md:grid-cols-2` |
| lg | 1024px | `lg:px-8` |
| xl | 1280px | `xl:max-w-7xl` |

## Button Patterns

```tsx
// Primary
<button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90">

// Secondary
<button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-md hover:bg-secondary/80">

// Outline
<button className="border border-border bg-transparent px-4 py-2 rounded-md hover:bg-accent">

// Ghost
<button className="bg-transparent px-4 py-2 rounded-md hover:bg-accent">
```

## Form Input

```tsx
<input
  className="w-full px-3 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
  placeholder="Enter text..."
/>
```

## Critical Rules

### Always Do
1. Use semantic color tokens (`bg-card`, `text-foreground`)
2. Apply mobile-first responsive design
3. Use consistent spacing scale
4. Add `transition-*` classes for interactions

### Never Do
1. Use raw Tailwind colors (`bg-blue-500`)
2. Skip responsive prefixes
3. Mix spacing scales randomly
4. Use fixed px values for text
