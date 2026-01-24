---
name: dify-frontend-testing
description: "Generate Vitest + React Testing Library tests for Dify frontend. Triggers on testing, spec files, coverage, Vitest, RTL, or test requests. Covers components, hooks, and utilities."
---

# Dify Frontend Testing

Generate high-quality frontend tests for Dify using Vitest and React Testing Library.

## Tech Stack

- Vitest 4.0.16 (test runner)
- React Testing Library 16.0 (component testing)
- jsdom (test environment)
- nock 14.0 (HTTP mocking)
- TypeScript 5.x

## Commands

```bash
pnpm test              # Run all tests
pnpm test:watch        # Watch mode
pnpm test:coverage     # Coverage report
pnpm analyze-component <path>  # Analyze complexity
```

## Testing Workflow

**Critical: One file at a time for multi-file directories.**

Process order by complexity:
1. Utilities
2. Hooks
3. Simple components
4. Complex components
5. Integration tests

## Core Principles

- **AAA Pattern**: Arrange, Act, Assert
- **Black-box testing**: Test behavior, not implementation
- **One behavior per test** with semantic naming
- **Integration testing preferred**
- Import real components; mock only external dependencies

## Required Test Scenarios

| Component Feature | Test Required |
|------------------|---------------|
| Rendering | Always |
| Props validation | Always |
| Edge cases | Always |
| State management | If present |
| Effects | If present |
| Event handlers | If present |
| API calls | If present |

## Coverage Targets

- Functions: 100%
- Statements: 100%
- Branches: >95%
- Lines: >95%

## Mocking Strategy

```typescript
// Mock external dependencies only
vi.mock('external-api', () => ({
  fetchData: vi.fn()
}))

// Import real project components
import { Button } from '@/components/button'
```
