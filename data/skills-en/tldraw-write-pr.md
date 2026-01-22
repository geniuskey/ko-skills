---
name: tldraw-write-pr
description: "Create pull requests for tldraw following Conventional Commits format. Covers PR title, body structure, and release notes guidelines."
---

# tldraw Pull Request Standards

Create PRs following tldraw's conventions.

## PR Title Format

Use Conventional Commits: `<type>(<scope>): <description>`

### Types

| Type | Purpose |
|------|---------|
| feat | New functionality |
| fix | Bug fixes |
| docs | Documentation |
| refactor | Code restructuring |
| perf | Performance |
| test | Testing |
| chore | Maintenance |

### Examples
```
feat(editor): add undo stack limit
fix(shapes): correct arrow binding position
docs(api): update createShapes reference
```

## PR Body Structure

```markdown
## Description

In order to [goal], this PR does [changes].

## Change Type

- [ ] `sdk` — Changes the public SDK
- [ ] `dotcom` — Changes dotcom
- [ ] `internal` — Internal changes only

## Test Plan

1. Step to verify
2. Another step

## Release Notes

Added undo stack limit configuration to editor options.
```

## Guidelines

- Description must be specific (no generic phrases)
- Exactly one change type checkbox
- Manual testing steps recommended
- Release notes in imperative mood
- Omit release notes for internal-only changes
- Add API section for API changes

## Restrictions

- Never include "Generated with Claude Code" unless PR relates to Claude Code
- Use sentence case, not title case
