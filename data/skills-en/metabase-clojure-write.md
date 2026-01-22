---
name: metabase-clojure-write
description: "Write Clojure/ClojureScript code following Metabase conventions. Use REPL-driven development with incremental testing and proper coding practices."
---

# Metabase Clojure Development

Write Clojure code using REPL-driven development.

## Tool Priority

When available, prefer `clojure-mcp` tools:
- `clojure_eval` - Direct REPL integration
- `clojure_edit` - Better error handling

Benefits over shell commands:
- No shell escaping issues
- Direct REPL integration
- Better error messages

## REPL-Driven Development

### Approach
1. Start with small, fundamental functions
2. Test thoroughly in REPL with edge cases
3. Build complexity through composition
4. Test each layer before building upon it

### Evaluation Loop
1. Write code into files
2. Load namespace with proper evaluation
3. Test functions with sample inputs
4. Convert REPL trials into `deftest`
5. Compose tested functions into larger tasks

## Critical Editing Rules

| Rule | Requirement |
|------|-------------|
| Parentheses | Maintain accurate counts |
| Readability | Verify with `-check-readable` after changes |
| File ending | End all files with newlines |
| Alignment | Keep tabular code columns aligned |
| Whitespace | Remove trailing spaces |

## Development Flow

```clojure
;; 1. Define small function
(defn process-item [item]
  (-> item
      validate
      transform))

;; 2. Test in REPL
(process-item {:id 1 :name "test"})

;; 3. Add to test file
(deftest process-item-test
  (is (= expected (process-item input))))
```
