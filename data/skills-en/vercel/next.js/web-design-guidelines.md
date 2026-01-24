---
name: web-design-guidelines
description: "Review UI code against Vercel Web Interface Guidelines. Use for accessibility checks, design audits, or UX evaluations. Validates against latest standards from Vercel Labs."
---

# Web Design Guidelines Review

Review UI code against Web Interface Guidelines.

## When to Use

- UI code review requests
- Accessibility checks
- Design audits
- UX evaluations

## Process

### 1. Fetch Guidelines
Retrieve current rules from:
```
https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md
```

### 2. Process Files
Accept file arguments or request patterns from user.

### 3. Validate Against Rules
Check all applicable guidelines.

### 4. Report Findings
Output in `file:line` format:
```
src/components/Button.tsx:42 - Missing accessible label
src/components/Modal.tsx:15 - Focus trap not implemented
```

## Common Checks

### Accessibility
- ARIA labels present
- Keyboard navigation
- Focus management
- Color contrast

### Responsive Design
- Mobile-first approach
- Breakpoint consistency
- Touch targets (44x44 minimum)

### Performance
- Image optimization
- Lazy loading
- Animation performance

### UX Patterns
- Loading states
- Error handling
- Empty states
- Micro-interactions

## Output Format

Terse `file:line` format as specified in guidelines document. Each finding includes:
- File path
- Line number
- Issue description
- Guideline reference
