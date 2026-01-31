---
name: find-skills
description: "Helps users discover and install agent skills when they ask questions like 'how do I do X', 'find a skill for X', 'is there a skill that can...', or express interest in extending capabilities."
---

# Find Skills

This skill guides users through discovering and installing packages from the open agent skills ecosystem using the Skills CLI (`npx skills`).

## Key Use Cases

Activate when users:
- Ask "how do I do X"
- Request skill searches
- Ask about specialized capabilities
- Express interest in extending functionality

## Core Commands

- `npx skills find [query]` - Interactive or keyword-based searches
- `npx skills add <package>` - Install skills from GitHub
- `npx skills check` - Check for updates
- `npx skills update` - Update installed skills

## Discovery Process

1. Identify the domain and specific task
2. Run search queries with relevant keywords
3. Present options with installation commands and skill.sh links
4. Offer to install globally with `-g -y` flags

## Common Categories

- Web development
- Testing
- DevOps
- Documentation
- Code quality
- Design
- Productivity tools

## Search Tips

- Use specific keyword combinations
- Try alternative terminology
- Check popular sources like vercel-labs and ComposioHQ

## Fallback Approach

When no skills match:
- Offer direct assistance
- Suggest creating custom skills via `npx skills init`
