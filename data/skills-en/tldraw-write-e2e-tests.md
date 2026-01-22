---
name: tldraw-write-e2e-tests
description: "Write Playwright E2E tests for tldraw. Covers test setup, editor manipulation, UI selection, and platform-specific patterns."
---

# tldraw E2E Testing with Playwright

Write end-to-end tests for tldraw using Playwright.

## Test Locations

- `apps/examples/e2e/`
- `apps/dotcom/client/e2e/`

## Setup Requirements

```typescript
import { Editor } from 'tldraw'
declare const editor: Editor
declare const __tldraw_ui_event: { name: string; data?: any }
```

Use `setupOrReset` in `beforeEach` for efficient test isolation.

## Core Interaction Methods

### Editor Manipulation
```typescript
// Execute in browser context - faster than UI
await page.evaluate(() => {
  editor.createShapes([{ type: 'geo', x: 100, y: 100 }])
})
```

### UI Selection
```typescript
// Use test IDs for toolbar items
await page.getByTestId('tools.rectangle').click()

// Or use fixtures
await toolbar.tools.rectangle.click()
```

### Menu Interactions
```typescript
// Helper functions for menus
await clickMenu(['edit', 'copy'])
await withMenu(['context'], async () => {
  await page.click('text=Delete')
})
```

## Testing Patterns

### Data-Driven Tests
```typescript
const shapes = ['rectangle', 'ellipse', 'arrow']
for (const shape of shapes) {
  test(`creates ${shape}`, async () => { ... })
}
```

### Platform-Specific
```typescript
const modifier = isMac ? 'Meta' : 'Control'
await page.keyboard.press(`${modifier}+C`)
```

## Helper Utilities

- `getAllShapeTypes()` - Get current shape types
- `sleep(ms)` - Wait for time
- `sleepFrames(n)` - Wait for animation frames

## Execution

```bash
yarn e2e                      # Examples
yarn e2e-dotcom              # Dotcom
yarn e2e -- --grep "pattern" # Filtered
```
