---
name: dify-frontend-code-review
description: "Review frontend files (.tsx, .ts, .js) for Dify project. Supports pending-change reviews and focused file reviews while applying checklist rules for code quality, performance, and business logic."
---

# Dify Frontend Code Review

Review frontend code for compliance with Dify coding standards.

## Review Modes

### Pending-Change Review
Examine staged/working files before commit.

### File-Targeted Review
Analyze specific named files against the ruleset.

## Checklist Categories

1. **Code Quality** - Clean code principles, naming, structure
2. **Performance** - React hooks, memoization, re-renders
3. **Business Logic** - Domain requirements, edge cases

## Review Process

1. Open relevant components
2. Identify violations:
   - Class naming issues
   - React hooks misuse
   - Prop memoization gaps
   - Styling inconsistencies
3. Capture code snippets
4. Organize findings by urgency

## Output Format

### Template A (With Findings)
```
## Urgent Issues
1. [file:line] Issue description
   - Code snippet
   - Fix recommendation

## Suggestions
1. [file:line] Improvement suggestion
   - Current code
   - Proposed change
```

### Template B (No Issues)
```
No issues found.
```

## Urgency Levels

| Level | Description |
|-------|-------------|
| Critical | Blocks commit, causes bugs |
| High | Performance or maintainability concern |
| Medium | Code style violation |
| Low | Suggestion for improvement |

Group 10+ items of same type as summaries.
