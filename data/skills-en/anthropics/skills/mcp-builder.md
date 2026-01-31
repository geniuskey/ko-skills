---
name: MCP Server Builder
description: "Guide for building high-quality MCP (Model Context Protocol) servers that enable LLMs to interact with external services."
tags:
  - MCP
  - API
  - TypeScript
  - Python
  - Integration
---

# MCP Server Development Guide

Build high-quality MCP (Model Context Protocol) servers that enable LLMs to interact with external services through well-designed tools.

## Four-Phase Development Process

### Phase 1: Deep Research and Planning

**Study MCP Design Principles:**
- Balance API coverage with workflow tools
- Design for LLM interaction patterns
- Plan tool granularity (not too broad, not too narrow)

**Review Documentation:**
- MCP protocol documentation: `https://modelcontextprotocol.io/sitemap.xml`
- Framework documentation (TypeScript or Python)
- Target API documentation

**Language Selection:**
- **TypeScript** (recommended): Superior SDK quality, excellent AI code generation support
- **Python**: Good for data-heavy integrations, FastMCP framework

### Phase 2: Implementation

**Project Structure:**
```
my-mcp-server/
├── src/
│   ├── index.ts          # Entry point
│   ├── tools/            # Tool implementations
│   ├── clients/          # API clients
│   └── types/            # Type definitions
├── package.json
└── tsconfig.json
```

**Core Infrastructure:**
```typescript
// API client with error handling
class ApiClient {
  private baseUrl: string;
  private apiKey: string;

  async request<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        headers: { 'Authorization': `Bearer ${this.apiKey}` },
        ...options
      });
      if (!response.ok) throw new ApiError(response);
      return response.json();
    } catch (error) {
      throw this.handleError(error);
    }
  }
}
```

**Tool Implementation:**
```typescript
// Use Zod for input validation
const searchSchema = z.object({
  query: z.string().describe("Search query"),
  limit: z.number().optional().default(10).describe("Max results")
});

server.tool("search", searchSchema, async ({ query, limit }) => {
  const results = await client.search(query, limit);
  return formatResults(results);
});
```

### Phase 3: Review and Test

**Code Quality Checklist:**
- [ ] Eliminate code duplication
- [ ] Consistent error handling across all tools
- [ ] Clear, descriptive tool names
- [ ] Comprehensive input validation
- [ ] Informative error messages

**Build and Test:**
```bash
# TypeScript
npm run build
npm run test

# Test with MCP Inspector
npx @modelcontextprotocol/inspector
```

### Phase 4: Create Evaluations

Design 10 complex, realistic questions to test LLM effectiveness:

**Question Criteria:**
- Independent (no dependencies between questions)
- Read-only (no side effects)
- Verifiable (deterministic answers)
- Stable (consistent API responses)

## Best Practices

### Tool Design

**Good Tool:**
```typescript
// Specific, focused functionality
server.tool("get_user_profile", userIdSchema, async ({ userId }) => {
  return await client.getUser(userId);
});
```

**Bad Tool:**
```typescript
// Too broad, unclear purpose
server.tool("do_everything", anySchema, async (params) => {
  // Tries to do too many things
});
```

### Error Handling

```typescript
// Return helpful errors
try {
  const result = await apiCall();
  return { success: true, data: result };
} catch (error) {
  return {
    success: false,
    error: error.message,
    suggestion: "Check API key or try again later"
  };
}
```

## Key Resources

- MCP Specification: https://modelcontextprotocol.io
- TypeScript SDK: @modelcontextprotocol/sdk
- Python SDK: mcp (PyPI)
- MCP Inspector: @modelcontextprotocol/inspector
