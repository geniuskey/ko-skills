---
name: superpowers-subagent-development
description: Use when executing implementation plans with independent tasks in the current session
author: obra
repo_url: https://github.com/obra/superpowers
---

# Subagent-Driven Development

Execute plan by dispatching fresh subagent per task, with two-stage review after each: spec compliance review first, then code quality review.

**Core principle:** Fresh subagent per task + two-stage review (spec then quality) = high quality, fast iteration

## When to Use

- Have implementation plan with mostly independent tasks
- Want to stay in this session (no context switch)
- Need fresh context per task (no confusion)

**vs. Executing Plans (parallel session):**
- Same session (no context switch)
- Fresh subagent per task (no context pollution)
- Two-stage review after each task
- Faster iteration (no human-in-loop between tasks)

## The Process

1. **Read plan, extract all tasks with full text, create TodoWrite**

2. **Per Task:**
   - Dispatch implementer subagent with full task text + context
   - Implementer implements, tests, commits, self-reviews
   - Dispatch spec reviewer subagent
   - If spec issues found → Implementer fixes → Re-review
   - Dispatch code quality reviewer subagent
   - If quality issues found → Implementer fixes → Re-review
   - Mark task complete

3. **After all tasks:**
   - Dispatch final code reviewer for entire implementation
   - Use finishing-a-development-branch skill

## Advantages

**vs. Manual execution:**
- Subagents follow TDD naturally
- Fresh context per task (no confusion)
- Parallel-safe (subagents don't interfere)

**Quality gates:**
- Self-review catches issues before handoff
- Two-stage review: spec compliance, then code quality
- Review loops ensure fixes actually work

## Red Flags

**Never:**
- Skip reviews (spec compliance OR code quality)
- Proceed with unfixed issues
- Dispatch multiple implementation subagents in parallel
- Make subagent read plan file (provide full text instead)
- **Start code quality review before spec compliance is approved**
- Move to next task while either review has open issues

**If subagent asks questions:**
- Answer clearly and completely
- Provide additional context if needed
- Don't rush them into implementation

**If reviewer finds issues:**
- Implementer (same subagent) fixes them
- Reviewer reviews again
- Repeat until approved
