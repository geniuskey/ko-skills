---
name: pnpm Best Practices
description: "Node.js package manager with strict dependency resolution. Use when running pnpm commands, configuring workspaces, or managing dependencies."
tags:
  - pnpm
  - Package Manager
  - Node.js
  - Monorepo
---

# pnpm Best Practices

pnpm is a fast, disk space efficient package manager with strict dependency resolution.

> Based on pnpm 10.x

## Key Features

- **Content-addressable store**: Deduplicates packages across all projects
- **Strict dependency resolution**: Prevents phantom dependencies
- **Workspace support**: First-class monorepo support

## Core Commands

```bash
pnpm install              # Install dependencies
pnpm add <pkg>            # Add package
pnpm add -D <pkg>         # Add dev dependency
pnpm remove <pkg>         # Remove package
pnpm update               # Update packages
pnpm run <script>         # Run script
pnpm exec <cmd>           # Execute command
pnpm dlx <pkg>            # Download and execute
```

## Workspace Commands

```bash
pnpm -r run build         # Run in all packages
pnpm --filter <pkg> build # Run in specific package
pnpm --filter "...<pkg>"  # Run in package and dependencies
pnpm --filter "<pkg>..."  # Run in package and dependents
```

## Configuration

### pnpm-workspace.yaml

```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

### .npmrc

```ini
auto-install-peers=true
strict-peer-dependencies=false
```

## Features

### Catalogs

Centralize dependency versions:

```yaml
# pnpm-workspace.yaml
catalog:
  react: ^18.2.0
  typescript: ^5.0.0
```

```json
// package.json
{ "dependencies": { "react": "catalog:" } }
```

### Overrides

```json
{
  "pnpm": {
    "overrides": {
      "lodash": "^4.17.21"
    }
  }
}
```

### Patches

```bash
pnpm patch <pkg>           # Create patch
pnpm patch-commit <path>   # Commit patch
```

## CI Best Practices

```yaml
# GitHub Actions
- uses: pnpm/action-setup@v4
- run: pnpm install --frozen-lockfile
```

Always use `--frozen-lockfile` in CI environments.
