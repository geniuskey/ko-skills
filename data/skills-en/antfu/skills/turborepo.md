---
name: Turborepo Best Practices
description: "Turborepo monorepo build system for JavaScript/TypeScript. Use when configuring task pipelines, caching, or managing monorepo structure."
tags:
  - Turborepo
  - Monorepo
  - Build
  - CI/CD
---

# Turborepo Best Practices

Build system for JavaScript/TypeScript monorepos. Turborepo caches task outputs and runs tasks in parallel based on dependency graph.

> Based on Turborepo 2.x

## IMPORTANT: Package Tasks, Not Root Tasks

**DO NOT create Root Tasks. ALWAYS create package tasks.**

```json
// DO THIS: Scripts in each package
// apps/web/package.json
{ "scripts": { "build": "next build", "lint": "eslint .", "test": "vitest" } }

// apps/api/package.json
{ "scripts": { "build": "tsc", "lint": "eslint .", "test": "vitest" } }
```

```json
// Root turbo.json registers tasks
{
  "tasks": {
    "build": { "dependsOn": ["^build"], "outputs": ["dist/**", ".next/**"] },
    "lint": {},
    "test": {}
  }
}
```

## turbo.json Configuration

```json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**", "!.next/cache/**"]
    },
    "test": {
      "dependsOn": ["build"]
    },
    "lint": {},
    "dev": {
      "cache": false,
      "persistent": true
    }
  }
}
```

## Key Concepts

### dependsOn

- `^build` - Run build in dependencies first
- `build` - Run build in same package first
- `$TASK` - Reference environment variable

### outputs

Files to cache:
- `dist/**` - Include dist folder
- `!dist/cache/**` - Exclude cache

### inputs

Files that affect cache:
- `src/**/*.ts` - TypeScript sources
- `package.json` - Package config

## CLI Commands

```bash
turbo run build              # Run build task
turbo run build --filter=web # Run in specific package
turbo run build --affected   # Run only affected packages
turbo run build --dry-run    # Show what would run
turbo run build --graph      # Visualize task graph
```

## Remote Caching

```bash
turbo login
turbo link
```

Or with environment variable:
```bash
TURBO_TOKEN=xxx TURBO_TEAM=team turbo run build
```

## Best Practices

1. **Use `^dependsOn`** for build dependencies
2. **Specify `outputs`** for cache effectiveness
3. **Use `--filter`** for targeted runs
4. **Enable remote cache** for CI
