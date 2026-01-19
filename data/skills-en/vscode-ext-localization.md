---
name: vscode-ext-localization
description: "Guidelines for proper localization of VS Code extensions, following VS Code extension development guidelines, libraries and good practices"
---

# VS Code Extension Localization

This skill helps you localize every aspect of VS Code extensions.

## When to use this skill

Use this skill when you need to:
- Localize new or existing contributed configurations (settings), commands, menus, views or walkthroughs
- Localize new or existing messages or other string resources contained in extension source code that are displayed to the end user

## Instructions

VS Code localization is composed by three different approaches, depending on the resource that is being localized. When a new localizable resource is created or updated, the corresponding localization for all currently available languages must be created/updated.

### 1. Configurations (Settings, Commands, Menus, Views, Walkthroughs)

Defined in `package.json`, localized via exclusive `package.nls.LANGID.json` files.

Example: `package.nls.pt-br.json` for Brazilian Portuguese (`pt-br`) localization

### 2. Walkthrough Content

Defined in Markdown files, localized via exclusive Markdown files per language.

Example: `walkthrough/someStep.pt-br.md` for Brazilian Portuguese localization

### 3. Messages and Strings in Source Code

Located in JavaScript or TypeScript files, localized via exclusive bundle files.

Example: `bundle.l10n.pt-br.json` for Brazilian Portuguese localization

## File Structure

```
extension/
├── package.json
├── package.nls.json           # Default (English) strings
├── package.nls.pt-br.json     # Brazilian Portuguese
├── package.nls.ja.json        # Japanese
├── l10n/
│   ├── bundle.l10n.json       # Default source strings
│   ├── bundle.l10n.pt-br.json # Brazilian Portuguese
│   └── bundle.l10n.ja.json    # Japanese
└── walkthrough/
    ├── step1.md               # Default (English)
    ├── step1.pt-br.md         # Brazilian Portuguese
    └── step1.ja.md            # Japanese
```

## Best Practices

- Always provide translations for all supported languages
- Keep translations consistent across the extension
- Use meaningful keys for easy identification
- Test localized content in different language settings
