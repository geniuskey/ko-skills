# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**ko-skills** is a Korean-language AI skills library website. It curates skills (prompts/instructions for AI agents like Claude, ChatGPT, Gemini) from various GitHub repositories and presents them with Korean translations.

- **Live site**: https://ko-skills.pages.dev
- **Hosting**: Cloudflare Pages (static export)
- **100 skills** from 30+ repositories

## Build Commands

```bash
# Install dependencies
pnpm install

# Development server
pnpm dev:web

# Generate static data + build
pnpm build:static

# Generate static data only (without build)
pnpm generate-data

# Lint
pnpm lint

# Deploy to Cloudflare Pages
pnpm deploy:cf
```

## Architecture

### Monorepo Structure

```
ko-skills/
├── apps/web/              # Next.js 14 app (static export)
├── packages/shared/       # Zod schemas & shared types
├── data/
│   ├── skills-en/         # English skill markdown files (owner/repo/skill.md)
│   └── skills-ko/         # Korean translations (same structure)
└── scripts/
    ├── generate-static-data.js   # Main data generation script
    └── update-korean-names.js    # Update Korean titles in frontmatter
```

### Data Flow

1. **Source**: Markdown files in `data/skills-en/` and `data/skills-ko/` organized by `owner/repo/skill.md`
2. **Generation**: `scripts/generate-static-data.js` parses markdown, fetches GitHub stars, generates JSON
3. **Output**: `apps/web/public/data/` contains:
   - `skills.json` - List of all skills
   - `skills/{id}.json` - Individual skill details
   - `repos.json` - Repository list with star counts
   - `tags.json` - Tag list with counts
4. **Frontend**: Next.js static pages fetch JSON at build time

### Key Files

| File | Purpose |
|------|---------|
| `scripts/generate-static-data.js` | Generates all static JSON data, fetches GitHub stars, maps skills to repos |
| `packages/shared/src/schemas/skill.ts` | Zod schema for Skill type |
| `apps/web/src/lib/data/static-provider.ts` | Data fetching for static mode |
| `apps/web/src/app/layout.tsx` | Root layout with GA, AdSense, theme, PWA |

### Adding New Skills

1. Add English markdown to `data/skills-en/{owner}/{repo}/{skill-slug}.md`
2. Add Korean translation to `data/skills-ko/{owner}/{repo}/{skill-slug}.md`
3. Update `repoMappings` in `generate-static-data.js` if new repo
4. Update `skillTags` in `generate-static-data.js` for tags
5. Run `pnpm build:static`

### Skill Markdown Format

```markdown
---
name: Korean Title Here
description: Korean description here
author: optional
repo_url: https://github.com/owner/repo
---

# Skill Title

Skill content in Korean...
```

## Tech Stack

- **Framework**: Next.js 14 (App Router, static export)
- **Styling**: Tailwind CSS
- **Types**: Zod schemas in `packages/shared`
- **Markdown**: react-markdown + remark-gfm + react-syntax-highlighter
- **PWA**: Service worker for offline support

## Important Behaviors

- **Korean-first display**: `title_ko` and `description_ko` shown by default
- **Skills sorted by GitHub stars**: Higher star repos appear first
- **Incremental IDs**: Skills get numeric IDs (1-100) based on star ranking
- **Bookmarks**: Stored in localStorage (client-side only)
