---
name: tldraw-write-issue
description: "Create and manage GitHub issues for tldraw repository. Covers title guidelines, issue types, labels, and triage process."
---

# tldraw GitHub Issue Management

Standards for managing GitHub issues in tldraw repository.

## Title Guidelines

- Sentence case (no ALL CAPS)
- No type prefixes like "Bug:" or "[Feature]"
- Enhancement: imperative mood ("Add padding option")
- Bug: describe symptoms
- Specific and understandable without reading body

## Issue Types

| Type | Description |
|------|-------------|
| Bug | Non-functional behavior |
| Feature | New capabilities |
| Example | SDK demonstrations |
| Task | Internal work |

## Label Usage

Keep minimal (1-2 per issue).

Common labels:
- `good first issue`
- `More Info Needed`
- `sdk`
- `dotcom`
- `a11y`
- `performance`
- `api`

## Issue Body Structure

### Bug Reports
- Reproduction steps
- Environment details
- Expected vs actual behavior

### Feature Requests
- Problem statement
- Proposed solution
- Alternatives considered

### Example Requests
- API patterns to demonstrate
- Use case description

## Triage Process

1. Verify new issues
2. Apply appropriate type
3. Clean up titles
4. Review stale issues
5. Apply "keep" labels for retention

## Restrictions

- No type prefixes in titles
- Don't apply automation labels manually
- No "Generated with Claude Code" in unrelated PRs
