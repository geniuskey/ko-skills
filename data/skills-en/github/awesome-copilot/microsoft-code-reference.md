---
name: microsoft-code-reference
description: "Access official Microsoft API documentation, code samples, and SDK references. Prevents hallucinated methods and verifies correct usage of Azure SDKs, .NET libraries, and Microsoft APIs."
compatibility: Requires Microsoft Learn MCP Server (https://learn.microsoft.com/api/mcp)
---

# Microsoft Code Reference

This MCP skill enables developers to access official Microsoft API documentation, code samples, and SDK references. It's designed to prevent hallucinated methods and verify correct usage of Azure SDKs, .NET libraries, and Microsoft APIs.

## Key Capabilities

The skill provides three main tools:

- **`microsoft_docs_search`**: Locate API methods, classes, and packages with namespace precision
- **`microsoft_code_sample_search`**: Retrieve official working code examples across multiple languages (C#, Python, JavaScript)
- **`microsoft_docs_fetch`**: Access complete API reference pages for detailed signatures and overloads

## Primary Use Cases

Verify Microsoft SDK code when:
- Method name seems "too convenient"
- You're mixing SDK versions
- The skill catches common issues like deprecated patterns and incorrect method signatures

## Validation Approach

The recommended workflow involves three steps:
1. Confirm the method exists
2. Fetch full details if needed
3. Find a working sample

This prevents errors from outdated patterns and ensures code matches current SDK specifications.

## Requirements

- Microsoft Learn MCP Server
- Operates across Azure services, .NET frameworks, and Microsoft Graph APIs
