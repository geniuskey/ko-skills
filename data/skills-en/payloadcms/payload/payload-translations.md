---
name: payload-translations
description: "Guide for generating translations in Payload CMS. Use when adding new translation strings to core packages or plugins. Covers the translation workflow and scaffolding new plugin translations."
---

# Payload CMS Translation Generation

Payload maintains separate translation systems for core packages and plugins.

## Core Translations

For core Payload packages (ui, payload, next):

1. **Add English translations**
   ```typescript
   // packages/translations/src/languages/en.ts
   export const en = {
     newKey: 'New translation string',
   }
   ```

2. **Add client key path** (if browser-accessible)
   ```typescript
   // packages/translations/src/clientKeys.ts
   // Use colon notation
   'namespace:newKey'
   ```

3. **Generate translations**
   ```bash
   cd tools/scripts
   pnpm generateTranslations:core
   ```

## Plugin Translations

For plugin packages:

1. **Verify translations folder exists**
   ```
   packages/plugin-{name}/src/translations/
   ```

2. **Add English translations** (namespaced under plugin name)
   ```typescript
   // packages/plugin-{name}/src/translations/languages/en.ts
   export const en = {
     pluginName: {
       newKey: 'Plugin translation',
     },
   }
   ```

3. **Generate translations**
   ```bash
   cd tools/scripts
   pnpm generateTranslations:plugin-{name}
   ```

## Scaffolding New Plugin Translations

If a plugin lacks translation infrastructure, create:

```
packages/plugin-{name}/src/translations/
├── types.ts          # Translation type definitions
├── index.ts          # Export translations and types
└── languages/
    └── en.ts         # English source strings
```

Also create:
- `tools/scripts/src/generateTranslations/plugin-{name}.ts`
- Add npm script to `tools/scripts/package.json`

## Requirements

**Environment variable required:**
```bash
export OPENAI_KEY=your_key
```

The system uses OpenAI to translate English source strings into other languages automatically.
