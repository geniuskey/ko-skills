---
name: resume-matcher-navigator
description: Codebase orientation for Resume Matcher. Use FIRST when exploring code, finding files, or understanding project structure.
author: srbhr
repo_url: https://github.com/srbhr/Resume-Matcher
---

# Resume Matcher Navigator

## Before searching code:

1. Read `docs/agent/architecture/backend-architecture.md` for backend structure
2. Read `docs/agent/architecture/frontend-architecture.md` for frontend structure
3. Check `docs/agent/apis/api-flow-maps.md` for endpoint mappings

## Quick paths:

- **Backend routers**: `apps/backend/app/routers/`
- **Frontend pages**: `apps/frontend/app/`
- **Design specs**: `docs/agent/design/`

## Architecture Overview

### Backend (FastAPI)
- `apps/backend/app/` - Main application
- `apps/backend/app/routers/` - API routes
- `apps/backend/app/models/` - Database models
- `apps/backend/app/services/` - Business logic

### Frontend (Next.js)
- `apps/frontend/app/` - App router pages
- `apps/frontend/components/` - React components
- `apps/frontend/lib/` - Utilities and helpers

### Shared
- `docs/agent/` - Agent documentation
- `docs/agent/design/` - Design system specs
- `docs/agent/architecture/` - Architecture documentation
