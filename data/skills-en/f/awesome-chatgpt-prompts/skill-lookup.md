---
name: skill-lookup
description: "Activates when the user asks about Agent Skills, searches for reusable AI capabilities, needs skill installations, or wants to extend Claude's capabilities with skills."
---

This skill enables discovery and installation of Agent Skills—reusable AI capabilities that extend Claude's functionality.

## When to Use This Skill

Activate this skill when the user:

- Asks about Agent Skills ("What skills are available?")
- Searches for reusable capabilities ("Find a skill for code review")
- Needs skill installations ("Install the debugging skill")
- Wants to extend Claude's capabilities with skills

## Available Tools

Use these MCP tools:

- `search_skills` - Search for skills by keyword
- `get_skill` - Get a specific skill by ID with all files

## How to Search for Skills

Call `search_skills` with:

- `query`: The search keywords from the user's request
- `limit`: Number of results (default 10, max 50)
- `category`: Filter by category slug
- `tag`: Filter by tag slug

Present results showing:
- Title and description
- Author information
- File inventory count
- Link to the skill

## How to Get a Skill

Call `get_skill` with:

- `id`: The skill ID

Returns complete metadata and all associated files including:
- SKILL.md (main instructions with frontmatter)
- Reference documentation
- Helper scripts in various languages
- Configuration files (JSON/YAML)

## How to Install a Skill

Installation workflow:

1. Retrieve skill files using `get_skill`
2. Create directory: `.claude/skills/{slug}/`
3. Save all components to appropriate locations
4. Confirm successful installation

## Skill Composition

Skills typically consist of:

- **SKILL.md** - Main instructions with YAML frontmatter
- **Documentation** - Reference docs and guides
- **Scripts** - Helper scripts (Python, JavaScript, etc.)
- **Config** - Configuration files (JSON, YAML)

## Guidelines

- Always search for existing skills before suggesting custom creation
- Present results clearly with file counts
- Confirm successful installations
- Explain activation contexts for installed skills
