---
name: github-issues
description: "Management of GitHub issues through the Model Context Protocol (MCP). Provides tools for creating, updating, fetching, searching, commenting on, and listing repository issues."
---

# GitHub Issues

This skill enables management of GitHub issues through the Model Context Protocol (MCP).

## Core Capabilities

The skill provides six MCP tools for issue management:
- Creating new issues
- Updating existing ones
- Fetching details
- Searching issues
- Adding comments
- Listing repository issues

## Key Workflow Steps

1. Identify the action type
2. Gather repository context
3. Structure content using appropriate templates
4. Execute the MCP tool call
5. Confirm results with the user

## Creating Issues

**Required fields:**
- Repository owner
- Repository name
- Clear title
- Structured markdown body content

**Optional parameters:**
- Labels
- Assignees
- Milestone tracking

### Title Recommendations

- Start with type prefixes like [Bug] or [Feature]
- Be specific and actionable
- Stay under 72 characters

### Body Structure

Choose templates based on issue type:
- Bug reports
- Feature requests
- Tasks

## Updating and Querying

The update tool modifies specific fields without affecting unchanged data:
- Title
- Body
- State
- Labels
- Assignees
- Milestone

Search and list functions help locate existing issues.

## Standard Labels

Suggested common labels for consistent issue categorization:
- `bug`
- `enhancement`
- `documentation`
- `good first issue`
- `help wanted`
- `high-priority`

## Best Practices

- Always confirm repository context before creation
- Request missing information rather than assuming details
- Link related issues when applicable
- Fetch current issue state before updating to preserve existing data
