---
name: tldraw-write-unit-tests
description: "Write unit and integration tests for tldraw SDK using Vitest. Covers TestEditor usage, assertion patterns, and workspace organization."
---

# tldraw Unit Testing with Vitest

Write unit and integration tests for tldraw SDK.

## Test Organization

- Unit tests: alongside source with `.test.ts`
- Integration tests: `src/test/` directories

## Workspace Selection

| Workspace | Use For |
|-----------|---------|
| `packages/editor` | Core functionality, geometry, managers |
| `packages/tldraw` | Tests requiring default shapes/tools |

## TestEditor Usage

```typescript
import { TestEditor } from '../TestEditor'

describe('Feature', () => {
  let editor: TestEditor

  beforeEach(() => {
    editor = new TestEditor()
  })

  afterEach(() => {
    editor.dispose()
  })

  it('creates shapes', () => {
    editor.createShapes([{ type: 'geo' }])
    expect(editor.currentPageShapes.length).toBe(1)
  })
})
```

## Common Methods

### Pointer Simulation
```typescript
editor.pointerDown(100, 100)
editor.pointerMove(200, 200)
editor.pointerUp()
```

### Keyboard Events
```typescript
editor.keyDown('Shift')
editor.keyUp('Shift')
```

### State Assertions
```typescript
editor.expectToBeIn('select.idle')
```

## Assertion Patterns

```typescript
// Partial matching
expect(shape).toMatchObject({ x: 100 })

// Floating-point comparison
expect(value).toCloselyMatchObject({ x: 100.001 }, 0.01)
```

## Mocking

```typescript
const spy = vi.spyOn(editor, 'method')
// ... test
spy.mockRestore()
```

## Execution

```bash
cd packages/tldraw && yarn test run
yarn test -- --grep "pattern"
```
