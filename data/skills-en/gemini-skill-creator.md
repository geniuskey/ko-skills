---
name: gemini-skill-creator
description: "Guide for building skills that extend Gemini CLI with specialized capabilities. Use when creating new skills with workflows, tool integrations, and domain expertise for Gemini."
---

# Gemini CLI Skill Creator

Build skills—modular packages extending Gemini CLI with specialized capabilities.

## Core Design Principles

### Concise Context Usage
> "The context window is a public good."

Only include information Gemini CLI genuinely needs. Every piece must justify its token cost.

### Matched Specificity
Align detail levels to task requirements:
- **Text instructions** - Flexible workflows
- **Pseudocode** - Preferred patterns with variation
- **Specific scripts** - Error-prone operations requiring precision

## Skill Structure

### Required: SKILL.md
```yaml
---
name: my-skill
description: Single-line description including triggering contexts
---

# Instructions in markdown
```

### Optional Resources
- **scripts/** - Deterministic code for reliable execution
- **references/** - Documentation and detailed information
- **assets/** - Templates, configuration files

## Key Rule
Information belongs in either SKILL.md *or* reference files, not duplicated. Keep SKILL.md lean under 500 lines.

## Creation Workflow

1. **Understand** - Gather concrete examples
2. **Plan** - Identify reusable contents (scripts, references, assets)
3. **Initialize** - Use `init_skill.cjs` script
4. **Edit** - Implement SKILL.md and resources
5. **Package** - Use `package_skill.cjs`
6. **Install** - Locally or at user level
7. **Iterate** - Improve based on real usage

## Writing Tips

- Use **imperative form** throughout
- Description must be **single-line** with triggering contexts
- Avoid nested references (keep one level deep from SKILL.md)
- Don't create extraneous files (README, CHANGELOG, etc.)
- Use **progressive disclosure**: metadata → SKILL.md → resources
