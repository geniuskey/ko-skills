---
name: Vitest Best Practices
description: "Vitest fast unit testing framework powered by Vite with Jest-compatible API. Use when writing tests, mocking, or configuring coverage."
tags:
  - Vitest
  - Testing
  - Vite
---

# Vitest Best Practices

Vitest is a next-generation testing framework powered by Vite. It provides a Jest-compatible API with native ESM, TypeScript, and JSX support out of the box.

> Based on Vitest 3.x

## Key Features

- **Vite-native**: Uses Vite's transformation pipeline for fast HMR-like test updates
- **Jest-compatible**: Drop-in replacement for most Jest test suites
- **Smart watch mode**: Only reruns affected tests based on module graph
- **Native ESM, TypeScript, JSX** support without configuration
- **Multi-threaded workers** for parallel test execution
- **Built-in coverage** via V8 or Istanbul

## Core Topics

| Topic | Description |
|-------|-------------|
| Configuration | Vitest and Vite config integration, defineConfig usage |
| Test API | test/it function, modifiers like skip, only, concurrent |
| Describe API | describe/suite for grouping tests and nested suites |
| Expect API | Assertions with toBe, toEqual, matchers |
| Hooks | beforeEach, afterEach, beforeAll, afterAll |

## Features

| Topic | Description |
|-------|-------------|
| Mocking | Mock functions, modules, timers, dates with vi utilities |
| Snapshots | Snapshot testing with toMatchSnapshot and inline snapshots |
| Coverage | Code coverage with V8 or Istanbul providers |
| Test Context | Test fixtures, context.expect, test.extend |
| Concurrency | Concurrent tests, parallel execution, sharding |

## Advanced

- **Vi Utilities**: vi helper for mock, spyOn, fake timers, hoisted, waitFor
- **Environments**: Test environments - node, jsdom, happy-dom, custom
- **Type Testing**: Type-level testing with expectTypeOf and assertType
- **Projects**: Multi-project workspaces, different configs per project
