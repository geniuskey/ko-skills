---
name: vscode-ext-commands
description: "Guidelines for contributing commands to VS Code extensions, covering naming conventions, visibility settings, localization, and alignment with VS Code extension development best practices."
---

# VS Code Extension Command Contribution

This skill provides guidelines for contributing commands to VS Code extensions, covering naming conventions, visibility settings, localization, and alignment with VS Code extension development best practices.

## Command Types & Attributes

The skill outlines distinct patterns for different command categories:

### 1. Regular Commands

- Should be accessible through the Command Palette by default
- Require a `category` definition
- Don't need icons unless used in the Side Bar

### 2. Side Bar Commands

- Follow a specific naming pattern beginning with underscore and suffixed with `#sideBar`
  - Example: `_extensionId.someCommand#sideBar`
- Must include an `icon`
- May include `enablement` rules
- Side Bar exclusive commands should not be visible in the Command Palette

## Universal Requirements

All VS Code commands must define a `title` regardless of category, visibility, or location.

When contributing to `view/title` or `view/item/context`:
- Specify positioning information
- Use conditional visibility rules (`when` clauses) as best practice

## Best Practices

- Use meaningful command IDs that reflect the action
- Provide clear, concise titles
- Include appropriate icons for visual context
- Define proper `when` clauses for conditional visibility
- Follow VS Code's naming conventions consistently
