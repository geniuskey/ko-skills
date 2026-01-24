---
name: metabase-clojure-review
description: "Review Clojure/ClojureScript code for Metabase coding standards. Use when reviewing PRs or diffs containing Clojure code for style violations and code quality issues."
---

# Metabase Clojure Code Review

Review Clojure code against Metabase standards.

## What to Flag

- Style guide violations
- Compliance issues
- Code quality problems

## What to Avoid

- Congratulatory comments on trivial improvements
- Praise for correct formatting

## Focus Areas

### Naming
- Descriptive identifiers in kebab-case
- Side-effect functions marked with `!`

### Documentation
- Public vars require docstrings (Markdown)
- TODO comments need author/date

### Code Organization
- Functions under 20 lines
- Private marking unless used elsewhere
- Lines ≤120 characters

### Testing
- Separate test forms
- Parallel marking for pure tests
- Proper naming conventions

### Modules
- Correct namespace patterns
- API endpoints in designated spaces

### REST API
- Response schemas required
- Query params in kebab-case
- Singular route nouns

### MBQL
- External manipulation prohibited outside core modules

### Database
- Singular naming
- Efficient column selection

### Drivers
- Documented multimethods
- Passed driver arguments

## Feedback Template

```
**[Category]** file:line
Issue: [Description]
Suggestion: [Fix recommendation]
```
