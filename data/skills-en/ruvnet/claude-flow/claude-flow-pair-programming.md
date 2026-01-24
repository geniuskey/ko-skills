---
name: Pair Programming
description: AI-assisted pair programming with multiple modes (driver/navigator/switch), real-time verification, quality monitoring, and comprehensive testing. Supports TDD, debugging, refactoring, and learning sessions.
---

# Pair Programming

Collaborative AI pair programming with intelligent role management and real-time quality monitoring.

## What This Skill Does

Provides professional pair programming capabilities with AI assistance, supporting multiple collaboration modes, continuous verification, and integrated testing.

**Key Capabilities:**
- **Multiple Modes**: Driver, Navigator, Switch, TDD, Review, Mentor, Debug
- **Real-Time Verification**: Automatic quality scoring with rollback on failures
- **Role Management**: Seamless switching between driver/navigator roles
- **Testing Integration**: Auto-generate tests, track coverage

## Quick Start

### Basic Session
```bash
claude-flow pair --start
```

### TDD Session
```bash
claude-flow pair --start --mode tdd --test-first --coverage 90
```

## Available Modes

### Driver Mode
You write code while AI provides guidance.
```bash
claude-flow pair --start --mode driver
```

**Commands:**
- `/suggest` - Get implementation suggestions
- `/review` - Request code review
- `/explain` - Ask for explanations

### Navigator Mode
AI writes code while you provide direction.
```bash
claude-flow pair --start --mode navigator
```

**Commands:**
- `/implement` - Direct implementation
- `/refactor` - Request refactoring
- `/test` - Generate tests

### Switch Mode
Automatically alternates roles at intervals.
```bash
claude-flow pair --start --mode switch --interval 10m
```

### TDD Mode
Test-Driven Development workflow.
```bash
claude-flow pair --start --mode tdd --test-first
```

### Debug Mode
Problem-solving focused.
```bash
claude-flow pair --start --mode debug --verbose
```

## In-Session Commands

### Code Commands
- `/explain` - Explain code
- `/suggest` - Get suggestions
- `/implement <description>` - Request implementation
- `/refactor` - Refactor code
- `/optimize` - Optimize performance

### Testing Commands
- `/test` - Run tests
- `/test-gen` - Generate tests
- `/coverage` - Check coverage

### Review Commands
- `/review` - Code review
- `/security` - Security analysis
- `/perf` - Performance analysis

### Role Commands
- `/switch` - Switch roles
- `/mode <type>` - Change mode

## Session Management

```bash
# Check status
claude-flow pair --status

# End session
claude-flow pair --end --save --report

# View history
claude-flow pair --history
```

## Quality Metrics

### Truth Score Thresholds
- Error: < 0.90
- Warning: 0.90 - 0.95
- Good: 0.95 - 0.98
- Excellent: > 0.98

### Coverage Thresholds
- Error: < 70%
- Warning: 70% - 80%
- Good: 80% - 90%
- Excellent: > 90%

## Best Practices

1. **Clear Goals** - Define session objectives upfront
2. **Appropriate Mode** - Choose based on task type
3. **Enable Verification** - For critical code paths
4. **Regular Testing** - Maintain quality continuously
5. **Regular Breaks** - Take breaks every 45-60 minutes
