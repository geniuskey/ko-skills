---
name: remotion-writing-docs
description: Guides for writing and editing Remotion documentation. Use when adding docs pages, editing MDX files, or writing documentation content.
author: remotion-dev
repo_url: https://github.com/remotion-dev/remotion
---

# Writing Remotion Documentation

Documentation lives in `packages/docs/docs` as `.mdx` files.

## Adding a New Page

1. Create a new `.mdx` file in `packages/docs/docs`
2. Add the document to `packages/docs/sidebars.ts`
3. Write the content following guidelines below
4. Run `bun render-cards.ts` in `packages/docs` to generate social preview cards

**One API per page**: Each function or API should have its own dedicated documentation page.

**Public API only**: Documentation is for public APIs only.

**Use headings for all fields**: Use `###` for top-level properties and `####` for nested properties.

## Language Guidelines

- **Keep it brief**: Extra words cause information loss
- **Link to terminology**: Use terminology page for Remotion-specific terms
- **Avoid emotions**: Remove filler like "Great! Let's move on..."
- **Address as "you"**: Not "we"
- **Don't assume it's easy**: Avoid "simply" and "just"

## Code Snippets

### Type-safe Snippets (preferred)

Use `twoslash` to check snippets against TypeScript:

````md
```ts twoslash
import {useCurrentFrame} from 'remotion';
const frame = useCurrentFrame();
```
````

### Hiding Imports

Use `// ---cut---` to hide setup code:

````md
```ts twoslash
import {useCurrentFrame} from 'remotion';
// ---cut---
const frame = useCurrentFrame();
```
````

## Special Components

### AvailableFrom

Indicate when a feature was added:

```md
## myFunction()<AvailableFrom v="4.0.123" />
```

### Optional Parameters

Add `?` to the heading for optional parameters:

```md
### onError?

Called when an error occurs. Default: errors are thrown.
```

## Verifying Docs

```bash
# from the monorepo root
bun run build-docs
```

This validates MDX syntax, twoslash snippets, and broken links.
