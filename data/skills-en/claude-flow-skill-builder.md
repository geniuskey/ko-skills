---
name: "Skill Builder"
description: "Create new Claude Code Skills with proper YAML frontmatter, progressive disclosure structure, and complete directory organization. Use when you need to build custom skills for specific workflows, generate skill templates, or understand the Claude Skills specification."
---

# Skill Builder

## What This Skill Does

Creates production-ready Claude Code Skills with proper YAML frontmatter, progressive disclosure architecture, and complete file/folder structure.

## Prerequisites

- Claude Code 2.0+ or Claude.ai with Skills support
- Basic understanding of Markdown and YAML

## Quick Start

### Creating Your First Skill

```bash
# 1. Create skill directory
mkdir -p ~/.claude/skills/my-first-skill

# 2. Create SKILL.md with proper format
cat > ~/.claude/skills/my-first-skill/SKILL.md << 'EOF'
---
name: "My First Skill"
description: "Brief description of what this skill does and when Claude should use it."
---

# My First Skill

## What This Skill Does
[Your instructions here]

## Quick Start
[Basic usage]
EOF
```

## YAML Frontmatter (REQUIRED)

Every SKILL.md **must** start with YAML frontmatter:

```yaml
---
name: "Skill Name"                    # REQUIRED: Max 64 chars
description: "What this skill does    # REQUIRED: Max 1024 chars
and when Claude should use it."       # Include BOTH what & when
---
```

### Field Requirements

**`name`** (REQUIRED):
- Max Length: 64 characters
- Format: Human-friendly display name
- Examples: "API Documentation Generator", "React Component Builder"

**`description`** (REQUIRED):
- Max Length: 1024 characters
- MUST include: What the skill does AND When to invoke it
- Example: "Generate OpenAPI 3.0 documentation from Express.js routes. Use when creating API docs or documenting endpoints."

## Directory Structure

### Minimal Skill (Required)
```
~/.claude/skills/
└── my-skill/
    └── SKILL.md                     # REQUIRED: Main skill file
```

### Full-Featured Skill
```
~/.claude/skills/
└── my-skill/
    ├── SKILL.md                     # REQUIRED
    ├── README.md                    # Optional: Human-readable docs
    ├── scripts/                     # Optional: Executable scripts
    └── resources/                   # Optional: Templates, examples
```

## Progressive Disclosure Architecture

Claude Code uses a 3-level system:

### Level 1: Metadata (Always Loaded)
- Name + Description (~200 chars per skill)
- Enables autonomous skill matching

### Level 2: SKILL.md Body (When Triggered)
- Main instructions (~1-10KB)
- Loaded only for active skills

### Level 3+: Referenced Files (On-Demand)
- Deep reference, examples, schemas
- Loaded only when accessed

## Content Structure

```markdown
---
name: "Your Skill Name"
description: "What and when"
---

# Your Skill Name

## Level 1: Overview
Brief 2-3 sentence description.

## Prerequisites
- Requirement 1
- Requirement 2

---

## Level 2: Quick Start

### Basic Usage
```bash
command --option value
```

---

## Level 3: Detailed Instructions

### Step-by-Step Guide
[Detailed steps]

---

## Level 4: Reference

### Troubleshooting
[Common issues]

### Related Skills
[Links to related skills]
```

## Validation Checklist

**YAML Frontmatter**:
- [ ] Starts with `---`
- [ ] Contains `name` field (max 64 chars)
- [ ] Contains `description` field (max 1024 chars)
- [ ] Description includes "what" and "when"
- [ ] Ends with `---`

**File Structure**:
- [ ] SKILL.md exists in skill directory
- [ ] Directory is directly in `~/.claude/skills/[skill-name]/`

**Content Quality**:
- [ ] Level 1 (Overview) is brief and clear
- [ ] Level 2 (Quick Start) shows common use case
- [ ] Examples are concrete and runnable
