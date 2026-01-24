---
name: vercel-react-best-practices
description: "React and Next.js performance optimization guidelines from Vercel Engineering. Use when writing, reviewing, or refactoring React/Next.js code for optimal performance patterns."
---

# Vercel React Best Practices

Comprehensive performance optimization for React and Next.js applications.

## When to Apply

- Component development
- Data fetching implementation
- Code review
- Refactoring
- Performance optimization

## Priority Categories (45 rules total)

### 1. Eliminating Waterfalls (CRITICAL)
- Avoid sequential async calls
- Parallelize data fetching
- Use `Promise.all` or `Promise.allSettled`

### 2. Bundle Size Optimization (CRITICAL)
- Dynamic imports for heavy components
- Tree-shaking friendly imports
- Analyze bundle with `@next/bundle-analyzer`

### 3. Server-Side Performance (HIGH)
- Implement proper caching strategies
- Optimize serialization
- Use streaming where applicable

### 4. Client-Side Data Fetching (MEDIUM-HIGH)
- Deduplicate requests
- Implement proper cache invalidation
- Use SWR or React Query patterns

### 5. Re-render Optimization (MEDIUM)
- Proper state colocation
- Strategic memoization
- Avoid prop drilling

### 6. Rendering Performance (MEDIUM)
- Optimize DOM updates
- Use CSS containment
- Virtualize long lists

### 7. JavaScript Performance (LOW-MEDIUM)
- Avoid unnecessary computations
- Use Web Workers for heavy tasks
- Debounce/throttle events

### 8. Advanced Patterns (LOW)
- Proper ref usage
- Callback optimization
- Custom hook patterns

## Rule Format

Each rule contains:
- Explanation of the issue
- Incorrect code example
- Correct code example
- Contextual references
