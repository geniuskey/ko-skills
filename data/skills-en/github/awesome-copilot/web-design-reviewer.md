---
name: web-design-reviewer
description: "Conduct visual website inspections and fix design issues programmatically. Enables systematic visual inspection of websites running locally or remotely, supporting static sites through full-stack frameworks."
---

# Web Design Reviewer

This skill enables professionals to identify and fix design issues through systematic visual inspection of websites running locally or remotely, supporting static sites through full-stack frameworks.

## Key Workflow Phases

The process follows four sequential stages:

1. **Information Gathering** - Understand the target website and its technology stack
2. **Visual Inspection** - Systematically inspect the website for design issues
3. **Issue Fixing** - Apply fixes programmatically
4. **Re-verification** - Confirm fixes and check for regressions

The workflow includes an iteration loop that returns to inspection if issues remain after fixes.

## Assessment Framework

Issues are categorized across multiple dimensions:

- **Layout problems** - overflow, overlap, alignment
- **Responsive design concerns** - mobile friendliness, breakpoint handling
- **Accessibility gaps** - contrast, focus states, alt text
- **Visual consistency** - typography, color schemes, spacing

## Testing Viewports

Testing occurs across viewport sizes:
- 375px (mobile)
- 768px (tablet)
- 1280px (desktop)
- 1920px (wide displays)

## Implementation Approach

The specification prioritizes:
- Minimal changes
- Respecting existing code patterns

Fixes target framework-specific solutions (React, Vue, Angular, etc.) with HTML/CSS/JS modifications directly at the source level.

## Required Tools

Browser automation capabilities are essential, with Playwright MCP cited as the reference implementation. The skill requires:
- Navigation
- Screenshot capture
- DOM retrieval
- File editing access

## Quality Controls

- Three-attempt limit exists before consulting users on persistent issues
- Before/after screenshots document all changes
- Regression testing confirms fixes haven't broken adjacent functionality
