---
name: metabase-typescript-review
description: "Review TypeScript/JavaScript code for Metabase coding standards. Use when reviewing PRs or diffs containing TS/JS code for style violations and code quality."
---

# Metabase TypeScript Code Review

Review TypeScript/JavaScript code against Metabase standards.

## Review Focus Areas

### 1. Standards Compliance
- Project coding conventions
- Consistent patterns
- Proper file organization

### 2. Code Quality
- Clean code principles
- DRY (Don't Repeat Yourself)
- SOLID principles
- Clear naming

### 3. Documentation
- JSDoc comments present and clear
- Complex logic explained
- Public API documented

### 4. Type Safety
- Proper TypeScript usage
- No unnecessary `any`
- Correct generic usage
- React best practices (if applicable)

## Review Checklist

```markdown
- [ ] Types properly defined
- [ ] No implicit any
- [ ] Null checks present
- [ ] Error handling complete
- [ ] Tests cover edge cases
- [ ] Naming is descriptive
- [ ] No unused code
- [ ] Imports organized
```

## Feedback Format

```
**[Severity]** file.ts:line
Category: [Type Safety | Code Quality | ...]
Issue: [Description]
Suggestion: [Fix recommendation]
```

## Severity Levels

| Level | Description |
|-------|-------------|
| Critical | Must fix before merge |
| High | Should fix |
| Medium | Recommended |
| Low | Nice to have |
