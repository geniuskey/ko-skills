---
name: nextjs-update-docs
description: "Guide for updating Next.js documentation based on code changes. Use when you need to update docs after modifying Next.js source code, creating new features, or fixing documentation issues."
---

# Next.js Documentation Updater

Helps update Next.js documentation based on code changes.

## Core Workflows

### Analyze Changes
Review what files changed on your branch using `git diff` and map them to documentation files.

### Update Existing Docs
Modify documentation with user confirmation at each step:
- Update props documentation
- Document behavior changes
- Update code examples

### Scaffold New Features
Create documentation for entirely new features using appropriate templates and conventions.

## Key Resources

Reference files to consult:
- `references/DOC-CONVENTIONS.md` - Complete frontmatter and formatting rules
- `references/CODE-TO-DOCS-MAPPING.md` - Source code to documentation mapping

## Quick Actions

1. Identify which documentation files correspond to your code changes
2. Review and update API reference docs with proper formatting
3. Create new guides or feature documentation
4. Validate changes with linting and formatting checks

## How to Start

- Share your changes or PR description
- Ask to analyze specific files on your branch
- Follow the step-by-step documentation update process
