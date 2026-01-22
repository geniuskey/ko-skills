---
name: bun-file-io
description: "Use when working on file operations like reading, writing, scanning, or deleting files in Bun. Summarizes preferred file APIs and patterns. Notes when to use filesystem helpers for directories."
---

# Bun File I/O

Preferred file APIs and patterns for Bun projects.

## When to Use

- Editing file I/O or scans in Bun projects
- Handling directory operations or external tools

## Bun File APIs

### Reading Files
```typescript
// Bun.file(path) is lazy; call methods to read
const file = Bun.file(path)
await file.text()        // Read as text
await file.json()        // Parse as JSON
await file.arrayBuffer() // Read as buffer
await file.bytes()       // Read as Uint8Array
await file.stream()      // Get ReadableStream
await file.exists()      // Check existence
```

### File Metadata
```typescript
file.size  // File size in bytes
file.type  // MIME type
file.name  // File name
```

### Writing Files
```typescript
// Bun.write supports strings, buffers, Blobs, Responses, files
await Bun.write(dest, input)

// For incremental writes
const writer = file.writer()
```

### Deleting Files
```typescript
await Bun.file(path).delete()
```

### File Scanning with Glob
```typescript
const glob = new Bun.Glob("**/*.ts")
const files = await Array.fromAsync(
  glob.scan({ cwd, absolute: true, onlyFiles: true, dot: false })
)
```

### Running External Tools
```typescript
const binary = Bun.which("tool-name")
const proc = Bun.spawn([binary, ...args])
const output = await Bun.readableStreamToText(proc.stderr)
```

## When to Use node:fs

Use `node:fs/promises` for directory operations:
- `mkdir`, `readdir`
- Recursive operations

## Best Practices

1. **Prefer Bun APIs over Node fs** for file access
2. **Check existence** with `Bun.file(...).exists()` before reading
3. **Use MIME checks** via `file.type` for binary/large files
4. **Use Bun.Glob** + `Array.fromAsync` for file scans
5. **Use path.join/resolve** for path manipulation
6. **Prefer promise .catch()** over try/catch when possible
