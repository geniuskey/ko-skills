---
name: metabase-docs-review
description: "Review documentation changes for Metabase writing style compliance. Use when reviewing PRs or files containing markdown documentation."
---

# Metabase Documentation Review

Review documentation for style guide compliance.

## Mode Detection

1. Check if GitHub PR tools available
2. If yes: Use PR review mode with pending reviews
3. If no: Output feedback conversationally

## Review Process

Examine changes for violations in:
- Tone
- Structure
- Links
- Formatting
- Code examples
- Sentence construction

Focus on issues worth mentioning, not every minor point.

## Critical Requirement

**All feedback must use sequential numbering starting from Issue 1.**

Format: `**Issue N: [Brief title]**`

No gaps in numbering - this is NON-NEGOTIABLE.

## PR Mode Workflow

1. Start pending review
2. Gather diff information
3. Identify all issues
4. Add comments in parallel (not sequentially)
5. Submit with empty body

## Local Mode Format

```markdown
**Issue 1: Missing heading**
- Line: 45
- Description: Section lacks H2 heading
- Suggestion: Add `## Configuration` before the code block

**Issue 2: Broken link**
- Line: 78
- Description: Link returns 404
- Suggestion: Update to current URL
```

## Style Checklist

- [ ] Conversational tone
- [ ] Active voice
- [ ] Clear structure
- [ ] Working links
- [ ] Proper code formatting
- [ ] Consistent terminology
