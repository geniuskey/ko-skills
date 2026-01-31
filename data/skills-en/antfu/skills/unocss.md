---
name: UnoCSS Best Practices
description: "UnoCSS instant atomic CSS engine, superset of Tailwind CSS. Use when configuring UnoCSS, writing utility rules, or shortcuts."
tags:
  - UnoCSS
  - CSS
  - Tailwind
  - Atomic CSS
---

# UnoCSS Best Practices

UnoCSS is an instant atomic CSS engine designed to be flexible and extensible. The core is un-opinionated - all CSS utilities are provided via presets. It's a superset of Tailwind CSS.

> Based on UnoCSS 66.x

**Important:** Before writing UnoCSS code, check for `uno.config.*` or `unocss.config.*` files to understand available presets, rules, and shortcuts.

## Core Topics

| Topic | Description |
|-------|-------------|
| Configuration | Config file setup and all configuration options |
| Rules | Static and dynamic rules for generating CSS utilities |
| Shortcuts | Combine multiple rules into single shorthands |
| Theme | Theming system for colors, breakpoints, and design tokens |
| Variants | Apply variations like hover:, dark:, responsive to rules |
| Extracting | How UnoCSS extracts utilities from source code |

## Main Presets

| Preset | Description |
|--------|-------------|
| Preset Wind3 | Tailwind CSS v3 / Windi CSS compatible (most common) |
| Preset Wind4 | Tailwind CSS v4 compatible with modern CSS features |
| Preset Mini | Minimal preset with essential utilities |

## Feature Presets

| Preset | Description |
|--------|-------------|
| Preset Icons | Pure CSS icons using Iconify with any icon set |
| Preset Attributify | Group utilities in HTML attributes instead of class |
| Preset Typography | Prose classes for typographic defaults |
| Preset Web Fonts | Easy Google Fonts integration |

## Transformers

- **Variant Group**: Shorthand for grouping utilities with common prefixes
- **Directives**: CSS directives: @apply, @screen, theme(), icon()
- **Compile Class**: Compile multiple classes into one hashed class

## Integrations

- **Vite Integration**: Setting up UnoCSS with Vite
- **Nuxt Integration**: UnoCSS module for Nuxt applications
