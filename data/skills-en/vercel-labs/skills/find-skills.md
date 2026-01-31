---
name: Find Skills
description: "Helps users discover and install agent skills when they ask questions like 'how do I do X', 'find a skill for X', 'is there a skill that can...', or express interest in extending capabilities."
tags:
  - Skills
  - Search
  - CLI
---

# Find Skills

This skill guides users through discovering and installing packages from the open agent skills ecosystem using the Skills CLI (`npx skills`).

## When to Use

Activate when users:
- Ask "how do I do X" where X might have an existing skill
- Say "find a skill for X" or "is there a skill for X"
- Ask "can you do X" where X is a specialized capability
- Express interest in extending agent capabilities
- Want to search for tools, templates, or workflows

## Core Commands

- `npx skills find [query]` - Interactive or keyword-based searches
- `npx skills add <package>` - Install skills from GitHub
- `npx skills check` - Check for updates
- `npx skills update` - Update installed skills

Browse skills at: https://skills.sh/

## Discovery Process

1. Identify the domain and specific task
2. Run search queries with relevant keywords
3. Present options with installation commands and skills.sh links
4. Offer to install globally with `-g -y` flags

## Common Categories

| Category        | Example Queries                          |
| --------------- | ---------------------------------------- |
| Web Development | react, nextjs, typescript, css, tailwind |
| Testing         | testing, jest, playwright, e2e           |
| DevOps          | deploy, docker, kubernetes, ci-cd        |
| Documentation   | docs, readme, changelog, api-docs        |
| Code Quality    | review, lint, refactor, best-practices   |
| Design          | ui, ux, design-system, accessibility     |
| Productivity    | workflow, automation, git                |

## Search Tips

- Use specific keyword combinations
- Try alternative terminology
- Check popular sources like vercel-labs and ComposioHQ

## Fallback Approach

When no skills match:
- Offer direct assistance using general capabilities
- Suggest creating custom skills via `npx skills init`
