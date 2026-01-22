---
name: dify-orpc-contract-first
description: "Implement contract-first API patterns in Dify frontend. Use when defining API contracts, creating typed service hooks, or integrating new endpoints with oRPC."
---

# oRPC Contract-First Development

Contract-first API patterns for Dify's frontend architecture.

## Directory Structure

```
web/contract/
├── base.ts                    # Base configurations
└── console/
    ├── system/               # System operations
    └── billing/              # Billing operations
```

## Implementation Workflow

### 1. Define Contract

```typescript
// web/contract/console/domain/operations.ts
import { contract } from '../base'

export const getItem = contract.route({
  path: '/api/items/{id}',
  method: 'GET',
  input: { params: { id: string } },
  output: ItemSchema
})
```

### 2. Register Router

```typescript
// web/contract/console/router.ts
import { getItem } from './domain/operations'

export const consoleRouter = router({
  items: {
    get: getItem
  }
})
```

### 3. Create Service Hook

```typescript
// web/services/items.ts
import { useQuery } from '@tanstack/react-query'
import { client } from './client'

export function useItem(id: string) {
  return useQuery({
    queryKey: ['items', id],
    queryFn: () => client.items.get({ params: { id } })
  })
}
```

## Critical Constraints

| Rule | Example |
|------|---------|
| Input structure | `{ params, query?, body? }` |
| Path parameters | Bracket notation: `{paramName}` |
| Imports | Direct file imports only |
| No barrel exports | Import from specific files |
| Router organization | Mirror API prefixes |

## Type Safety

Contracts provide end-to-end type safety:
- Request parameters validated at compile time
- Response types inferred automatically
- IDE autocomplete for all API operations
