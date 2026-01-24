---
name: dify-component-refactoring
description: "Refactor high-complexity React components in Dify frontend. Use when complexity > 50 or lineCount > 300, for code splitting, hook extraction, or complexity reduction. Avoid for simple components or third-party wrappers."
---

# Dify Component Refactoring

Systematic guidance for refactoring complex React components in Dify's frontend codebase.

## When to Use

- `pnpm analyze-component --json` shows complexity > 50
- Component lineCount > 300
- User requests code splitting or hook extraction
- `pnpm analyze-component` recommends refactoring before testing

## Complexity Score Ranges

| Score | Action |
|-------|--------|
| 0-25 | Ready for testing |
| 26-50 | Consider refactoring |
| 51-75 | Refactor before testing |
| 76-100 | Must refactor |

## Key Refactoring Patterns

### 1. Custom Hook Extraction
Move state management and business logic into dedicated hooks.
- Naming: `use-<feature>.ts`
- Location: Component's subdirectory

### 2. Sub-Component Division
Break monolithic components into focused pieces.
- Organize in subdirectories
- Each component has single responsibility

### 3. Conditional Logic Simplification
- Replace nested conditionals with lookup tables
- Use early returns

### 4. API/Data Logic Extraction
- Use React Query hooks for data fetching
- Separate transformation logic

### 5. Modal/Dialog Management
- Consolidate modal states into management hooks
- Single hook controls multiple modals

### 6. Form Logic Abstraction
- Use `@tanstack/react-form` patterns
- Follow existing infrastructure

## Workflow

1. Run `pnpm analyze-component <path>` for metrics
2. Identify extraction candidates
3. Extract incrementally (one change at a time)
4. Verify between each extraction:
   - `pnpm lint`
   - `pnpm typecheck`
   - Run relevant tests
5. Re-analyze for updated complexity score
