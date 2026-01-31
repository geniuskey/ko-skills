---
name: Planning with Files
description: "Manus-style file-based planning for complex tasks. Creates task_plan.md, findings.md, and progress.md for multi-step projects."
tags:
  - Planning
  - Workflow
  - Project Management
---

# Planning with Files

Work like Manus: Use persistent markdown files as your "working memory on disk."

## When to Use

- Complex multi-step tasks
- Research projects
- Any task requiring >5 tool calls
- Projects needing session recovery

## Core Files

### task_plan.md

The master plan with phases and tasks:

```md
# Task Plan

## Objective
[Clear statement of what we're building]

## Phases

### Phase 1: Setup
- [ ] Task 1.1
- [ ] Task 1.2

### Phase 2: Implementation
- [ ] Task 2.1
- [ ] Task 2.2

## Current Status
Phase 1 in progress

## Blockers
None
```

### findings.md

Research and discoveries:

```md
# Findings

## Key Discoveries

### [Topic 1]
- Finding 1
- Finding 2

### [Topic 2]
- Finding A
- Finding B

## Questions to Resolve
- Question 1?
- Question 2?
```

### progress.md

Session log and progress:

```md
# Progress Log

## Session [Date]

### Completed
- Task 1.1 ✓
- Task 1.2 ✓

### In Progress
- Task 2.1

### Notes
- Important observation
```

## Workflow

1. **Start**: Create task_plan.md with phases
2. **Research**: Log discoveries in findings.md
3. **Execute**: Update progress.md as you work
4. **Complete**: Check off tasks in task_plan.md

## Session Recovery

After `/clear` or new session:
1. Read existing planning files
2. Check git diff for unsynced changes
3. Update planning files
4. Continue from last state

## Best Practices

- Update task_plan.md status after each phase
- Log all important findings immediately
- Keep progress.md current for recovery
- Use clear task descriptions
