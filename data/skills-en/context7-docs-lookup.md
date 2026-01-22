---
name: context7-docs-lookup
description: "Fetches current documentation for libraries, frameworks, and APIs using Context7 MCP. Use instead of relying on training data when answering setup, configuration, or API questions about specific libraries."
---

# Context7 Documentation Lookup

Fetch current documentation for libraries, frameworks, and APIs rather than relying on training data.

## When to Use

Activate when users ask about:
- Setup/configuration ("How do I configure Next.js middleware?")
- Code involving libraries ("Write a Prisma query for...")
- API references ("What are the Supabase auth methods?")
- Specific frameworks (React, Vue, Svelte, Express, Tailwind, etc.)

## Workflow

### Step 1: Identify the Library
```
resolve-library-id(
  libraryName: "library from question",
  query: "user's full question"
)
```

### Step 2: Choose Best Match
Select from results based on:
- Name accuracy
- Benchmark scores (higher = better documentation quality)
- Version specificity if mentioned

### Step 3: Retrieve Documentation
```
query-docs(
  libraryId: "selected-library-id",
  query: "user's specific question"
)
```

### Step 4: Respond with Current Information
- Incorporate fetched documentation
- Include relevant code examples
- Reference library versions when applicable

## Key Principles

### Specificity Matters
Pass the complete user question for optimal results.

### Honor Version Requests
If users specify versions, use corresponding library IDs.

### Prioritize Official Sources
Choose primary packages over community alternatives when multiple options exist.

## Supported Libraries

Common libraries with documentation available:
- React, Vue, Svelte, Angular
- Next.js, Nuxt, SvelteKit
- Express, Fastify, Hono
- Prisma, Drizzle, TypeORM
- Tailwind CSS, shadcn/ui
- Supabase, Firebase
- And many more...
