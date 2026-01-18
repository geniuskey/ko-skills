# CLAUDE.md — ko-skills

## 1) Project Overview
**ko-skills** is a personal curation site that collects and presents high-quality **Korean-language skills** sourced from [SkillsMP](https://skillsmp.com/).  
Primary goals:
- Build a fast, searchable “Korean skills library” for personal use.
- Provide reliable attribution (original source links, authors, repositories, licenses when available).
- Maintain a repeatable ingestion + scoring pipeline so the library stays current.

Non-goals (initially):
- Multi-user accounts, payments, social features.
- Full-text rehosting beyond what is necessary for personal browsing (prefer summary + link-first).

## 2) Target Stack (Cloudflare + GitHub)
- **Frontend**: Cloudflare Pages (Next.js recommended; Astro acceptable)
- **Backend**: Cloudflare Workers (API gateway + scheduled ingestion)
- **Storage**:
  - **D1**: canonical structured data (skills metadata, scoring, tags, bookmarks, notes)
  - **KV**: response cache and computed views
  - **R2 (optional)**: skill body snapshots or markdown cache if needed later
- **CI/CD**: GitHub Actions optional; Cloudflare Pages deploy from GitHub is primary.

## 3) Key Product Behaviors
### Content policy & attribution
- Always show: skill title, short description, original URL, and source repo/author if provided.
- If displaying skill content (e.g., SKILL.md excerpts), keep it minimal and include attribution and license metadata when available.
- Prefer storing and showing:
  - Metadata + summary + link
  - Personal notes and tags

### Korean-only rule (v1)
A skill is considered **Korean** if one of the following holds:
- `language` or equivalent field from the source indicates Korean, OR
- Heuristic detection on content/description indicates Korean (Hangul ratio threshold), OR
- Manual override in curation config.

### “Good content” scoring (v1)
Compute `quality_score` as a weighted sum using available signals:
- stars / popularity (log-scaled)
- recency / last_updated
- documentation completeness signals (length, headings count, presence of usage/examples)
- presence of manifest (e.g., marketplace.json) if applicable
- manual personal rating (optional override)

## 4) Repository Structure (expected)
```

ko-skills/
  apps/
  web/                 # Cloudflare Pages app
  worker/              # Cloudflare Worker (API + cron ingestion)
  packages/
  shared/              # shared types, zod schemas, scoring utils
  db/
  migrations/          # D1 migrations
  seed/                # seed scripts (optional)
  data/
  curation/            # personal curated overrides (yaml/json)
  docs/
  architecture/        # ADRs and design notes

```

## 5) API & Data Flow (high-level)
### Ingestion (cron)
1) Fetch candidate skills from SkillsMP API (multiple queries / categories).
2) Normalize and upsert into D1.
3) Determine `is_korean` via:
   - declared language if present
   - heuristic language detection on title/summary/content
   - manual overrides
4) Compute `quality_score`.
5) Update KV caches for list endpoints.

### Serving (worker API)
Frontend calls the Worker, not SkillsMP directly, to keep keys private and unify caching.
Example endpoints:
- `GET /api/skills?lang=ko&sort=score|stars|recent&tag=...`
- `GET /api/skills/:id`
- `POST /api/bookmarks/:id` (if auth not needed, can use cookie-based or local-only mode)
- `GET /api/search?q=...`

## 6) D1 Schema (v1 guidance)
Tables (minimum):
- `skills`
  - `id` (text pk)
  - `title`, `description`, `source_url`
  - `repo_url`, `author`, `license`
  - `stars` (int), `last_updated_at` (datetime)
  - `language_declared` (text null)
  - `is_korean` (int boolean)
  - `quality_score` (real)
  - `content_hash` (text) / `updated_at` (datetime)
- `skill_tags`
  - `skill_id`, `tag`
- `bookmarks`
  - `skill_id`, `created_at`
- `notes`
  - `skill_id`, `note`, `updated_at`

All schema changes must be done via migrations.

## 7) Curation Overrides (personal control)
Maintain `data/curation/overrides.yml` with:
- forced include/exclude by skill id or source url
- manual tags
- manual scores/ratings
- language overrides

Overrides must always take precedence over automatic inference.

## 8) Engineering Standards
### TypeScript & validation
- TypeScript everywhere (web + worker).
- Use `zod` schemas in `packages/shared` for:
  - SkillsMP API responses
  - internal DB models
  - API responses to the frontend

### Error handling
- Worker must never leak secrets or stack traces.
- All external requests must have timeouts and retry with backoff (bounded).
- Use structured logging (console JSON acceptable).

### Performance
- Use KV caching for list endpoints with short TTL (e.g., 5–30 minutes).
- Use conditional fetch / ETag or content hash if supported by source.
- Prefer incremental updates (upsert changed records only).

### Security
- SkillsMP API keys stored as Cloudflare secrets.
- No keys in client.
- If later adding personal write actions from the browser:
  - implement simple auth (Cloudflare Access or token) or local-only mode.
  - rate limit write endpoints.

## 9) Cloudflare Implementation Notes
- Use `wrangler` for Worker + D1 migrations.
- Use Pages environment variables for public config (base URL).
- Use Worker environment variables/secrets for API keys and DB bindings.

## 10) Definition of Done (v1)
- Pages deploys successfully from GitHub main branch.
- Worker provides list + detail endpoints with KV caching.
- Cron ingestion populates D1 and updates daily.
- UI supports:
  - Korean-only listing (default on)
  - search
  - bookmark and personal notes (at least locally or via DB)
- Attribution visible on every skill detail page.

## 11) Development Workflow
- Branch strategy: `main` + feature branches, PR required.
- Linting/format: ESLint + Prettier.
- Testing (minimum):
  - unit tests for scoring + language detection
  - integration test for Worker list endpoint (optional in v1)

## 12) Prompting Guidance for Claude (project assistant)
When asked to implement features, Claude should:
1) Propose the minimal change set aligned with v1 goals.
2) Keep the stack Cloudflare-first: Pages + Worker + D1.
3) Avoid introducing heavy dependencies unless justified.
4) Provide code with file paths and clear migration steps.
5) Ensure attribution and Korean-only rules remain intact.
