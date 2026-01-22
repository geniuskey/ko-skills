---
name: js-test-writer
description: "Generate Vitest tests for code examples in JavaScript concept documentation. Follow project conventions and reference source lines for traceability."
---

# JavaScript Concept Test Writer

Generate comprehensive Vitest tests for documentation code examples.

## When to Use

- After writing a new concept page
- Adding new code examples
- Updating existing examples
- Verifying documentation accuracy

## Code Example Categories

| Category | Action |
|----------|--------|
| Testable | Has console.log with output → Write tests |
| DOM-specific | Uses document/window → Separate DOM test file |
| Error examples | Intentionally throws → Use `toThrow` |
| Conceptual | ASCII diagrams, pseudo-code → Skip |

## Test File Structure

```
tests/
├── fundamentals/           # Concepts 1-6
├── functions-execution/    # Concepts 7-8
├── async-javascript/       # Concepts 20-22
└── advanced-topics/        # Concepts 23-31
```

## Test Pattern Examples

### Basic Assertion
```javascript
// From lines XX-YY: typeof examples
it('should return correct type', () => {
  expect(typeof "hello").toBe("string")
})
```

### Error Testing
```javascript
it('should throw TypeError', () => {
  expect(() => {
    null.property
  }).toThrow(TypeError)
})
```

### Async Testing
```javascript
it('should resolve promise', async () => {
  const promise = Promise.resolve("done")
  await expect(promise).resolves.toBe("done")
})
```

## Conventions

- Explicit imports from vitest
- Describe/it nesting pattern
- Test names start with "should"
- File naming: `{concept}.test.js`
- DOM tests: `{concept}.dom.test.js`
- Always include source line references

## Quality Checklist

- [ ] All testable examples have tests
- [ ] Source line references included
- [ ] Async tests use async/await
- [ ] Object comparisons use `toEqual`
- [ ] All tests pass
