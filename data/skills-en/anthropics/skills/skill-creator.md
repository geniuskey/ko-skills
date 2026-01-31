---
name: Skill Creator
description: "Guide for creating new skills that extend Claude's capabilities with specialized knowledge and workflows."
tags:
  - Skills
  - Development
  - Claude
  - AI
---

# Skill Creator Guide

Learn to build effective skills that extend Claude's capabilities with specialized knowledge and workflows.

## Key Principles

### Conciseness Matters
"The context window is a public good."

- Assume Claude is already intelligent
- Only include necessary information
- Avoid redundant explanations
- Use progressive disclosure

### Freedom Levels

| Level | Use Case | Style |
|-------|----------|-------|
| High | Flexible approaches | Guidelines only |
| Medium | Structured tasks | Pseudocode |
| Low | Fragile operations | Exact sequences |

## Skill Structure

Every skill requires a `SKILL.md` file:

```yaml
---
name: my-skill-name
description: Complete description of purpose and when to use
---

# My Skill Name

[Instructions Claude follows when skill is active]

## Examples
- Example usage 1
- Example usage 2

## Guidelines
- Guideline 1
- Guideline 2
```

### Optional Resources

```
my-skill/
├── SKILL.md           # Required - main instructions
├── scripts/           # Executable code for deterministic tasks
│   └── process.py
├── references/        # Documentation loaded as needed
│   └── api-docs.md
└── assets/            # Templates and output files
    └── template.html
```

## Creation Process

### Step 1: Understand Use Cases
- What problems does this skill solve?
- Who will use it?
- What are common scenarios?

### Step 2: Plan Reusable Content
- What knowledge is needed?
- What procedures must be exact?
- What can be flexible?

### Step 3: Initialize Skill
```bash
python init_skill.py my-skill-name
```

### Step 4: Implement Resources
- Write SKILL.md with core instructions
- Add scripts for deterministic operations
- Create reference docs for complex topics

### Step 5: Package Skill
```bash
python package_skill.py my-skill
```

### Step 6: Iterate
Test with real usage and refine based on feedback.

## Design Patterns

### Progressive Disclosure
```
SKILL.md
├── Always loaded: metadata, description
├── Loaded when triggered: core instructions
└── Loaded on demand: references/*.md
```

### Multi-Domain Skills
```
references/
├── domain-a.md
├── domain-b.md
└── domain-c.md
```

### Avoid Duplication
- **SKILL.md**: Essential procedural instructions
- **references/**: Detailed schemas, examples, edge cases

## Description Best Practices

The `description` field determines when Claude uses your skill:

**Good:**
```yaml
description: "Create and edit Excel spreadsheets with formulas, charts, and data analysis. Use for financial models, data reports, and CSV conversions."
```

**Bad:**
```yaml
description: "Excel stuff"
```

## Quality Checklist

- [ ] Clear, specific description
- [ ] Minimal but complete SKILL.md
- [ ] References for complex topics
- [ ] Scripts for exact operations
- [ ] Tested with real scenarios
- [ ] No redundant information
