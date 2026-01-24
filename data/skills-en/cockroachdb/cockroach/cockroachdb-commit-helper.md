---
name: cockroachdb-commit-helper
description: Help create git commits and PRs with properly formatted messages and release notes following CockroachDB conventions. Use when committing changes or creating pull requests.
author: cockroachdb
repo_url: https://github.com/cockroachdb/cockroach
---

# CockroachDB Commit Helper

Help the user create properly formatted commit messages and release notes that follow CockroachDB conventions.

## Workflow

1. **Analyze the changes**: Run `git diff --staged` or `git diff` to understand what was modified
2. **Determine the package prefix**: Identify the primary package affected
3. **Ask the user** for issue/epic number and release note category
4. **Write the subject line**: Imperative mood, no period, under 72 characters
5. **Write the body**: Explain the before/after, why the change was needed
6. **Add issue references**: Include Resolves/Epic as appropriate
7. **Write the release note**: Clear, user-focused description of the change
8. **Create the commit** using the properly formatted message

## Commit Message Structure

```
package: imperative title without period

Detailed explanation of what changed, why it changed, and
how it impacts users. Explain the problem that existed
before and how this commit solves it.

Resolves: #123
Epic: CRDB-357

Release note (category): Description of user-facing change
in past or present tense.
```

**Key Requirements:**
- **Must** include release note annotation (even if "Release note: None")
- **Must** include issue or epic reference
- **Must** separate subject from body with blank line
- **Recommended** prefix subject with affected package/area

## Release Note Categories

- `backward-incompatible change` - Breaking changes to stable interfaces
- `enterprise change` - Features requiring enterprise license
- `ops change` - Commands/endpoints for operators
- `cli change` - Commands for developers/contributors
- `sql change` - SQL statements, functions, system catalogs
- `ui change` - DB Console changes
- `security update` - Security feature changes
- `performance improvement` - Performance enhancements
- `bug fix` - Problem fixes
- `general change` - Changes that don't fit elsewhere

## Issue References
- `Resolves: #123` - Auto-closes issue on PR merge
- `See also: #456, #789` - Cross-references issues
- `Epic: CRDB-357` - Links to epic

## Pull Request Guidelines
- **Create PRs from your personal fork**, not directly on cockroachdb/cockroach
- **Single-commit PRs**: PR title should match commit title, PR body should match commit body
