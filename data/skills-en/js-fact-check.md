---
name: js-fact-check
description: "Verify technical accuracy of JavaScript concept pages. Check code examples, MDN/ECMAScript compliance, and external resources to prevent misinformation."
---

# JavaScript Fact Checker

Verify technical accuracy in JavaScript documentation.

## Five-Phase Methodology

### Phase 1: Code Example Verification
- Test all code blocks for correct output
- Validate both "correct" (✓) and "wrong" (❌) examples
- Run project test suite
- Flag untested examples

### Phase 2: MDN Documentation
- Validate all MDN links (200 status)
- Cross-reference API descriptions
- Check for deprecated methods
- Verify browser compatibility claims

### Phase 3: ECMAScript Spec Compliance
For edge cases and behavioral claims:
- Check against https://tc39.es/ecma262/
- Focus on type coercion, equality, execution

### Phase 4: External Resources
- Confirm links load (no 404s)
- Verify content accuracy
- Check publication dates (prefer post-2015 for ES6+)
- Flag paywalls or anti-patterns

### Phase 5: Technical Claims Audit
Review prose for:
- Unsupported "always/never" claims
- Unverified performance assertions
- Vague browser behavior descriptions
- Oversimplified comparisons

## Common Misconceptions

| Claim | Reality |
|-------|---------|
| "typeof null is 'null'" | Returns 'object' |
| "== only checks value" | Performs type coercion |
| "const prevents mutation" | Only prevents reassignment |
| "arrow functions have no this" | They inherit from enclosing scope |

## Report Template

```markdown
## Fact-Check Report

### Code Examples
- [ ] All examples tested
- [ ] Output matches documentation

### Links
- [ ] MDN links valid
- [ ] External links accessible

### Technical Claims
- [ ] No unsupported assertions
- [ ] Spec-compliant descriptions
```
