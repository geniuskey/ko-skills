---
name: metabase-typescript-write
description: "Write TypeScript/JavaScript code following Metabase coding standards and best practices. Use when developing or refactoring TS/JS code."
---

# Metabase TypeScript Development

Write TypeScript/JavaScript following Metabase conventions.

## Development Workflow

1. Understand requirements
2. Review existing patterns in codebase
3. Write type definitions first
4. Implement with proper error handling
5. Add tests
6. Document public APIs

## TypeScript Best Practices

### Type Definitions
```typescript
// Prefer interfaces for object shapes
interface User {
  id: string;
  name: string;
  email: string;
}

// Use type for unions and complex types
type Status = 'pending' | 'active' | 'inactive';
```

### Avoid `any`
```typescript
// Bad
function process(data: any) { ... }

// Good
function process<T>(data: T) { ... }
```

### Null Safety
```typescript
// Use optional chaining
const name = user?.profile?.name;

// Use nullish coalescing
const value = input ?? defaultValue;
```

## Code Organization

| Element | Location |
|---------|----------|
| Types | `types/` directory |
| Components | `components/` by feature |
| Utilities | `lib/` or `utils/` |
| API calls | `services/` |

## Testing

- Write tests alongside implementation
- Cover edge cases
- Mock external dependencies
- Use descriptive test names
