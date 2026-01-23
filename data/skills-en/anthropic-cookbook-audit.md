---
name: anthropic-cookbook-audit
description: Audit an Anthropic Cookbook notebook based on a rubric. Use whenever a notebook review or audit is requested.
author: anthropics
repo_url: https://github.com/anthropics/claude-cookbooks
---

# Cookbook Audit

## Instructions

Review the requested Cookbook notebook using the style guide and rubric. Provide a score based on scoring guidelines and recommendations on improving the cookbook.

## Workflow

1. **Identify the notebook**: Ask user for path if not provided
2. **Run automated checks**: Use validation script to catch technical issues
3. **Review markdown output**: Check generated markdown for easier review
4. **Manual review**: Evaluate against style guide and rubric
5. **Score each dimension**: Apply scoring guidelines objectively
6. **Generate report**: Follow the audit report format
7. **Provide specific examples**: Show concrete improvements

## Audit Report Format

### Executive Summary
- **Overall Score**: X/20
- **Key Strengths** (2-3 bullet points)
- **Critical Issues** (2-3 bullet points)

### Detailed Scoring

#### 1. Narrative Quality: X/5
[Brief justification with specific examples]

#### 2. Code Quality: X/5
[Brief justification with specific examples]

#### 3. Technical Accuracy: X/5
[Brief justification with specific examples]

#### 4. Actionability & Understanding: X/5
[Brief justification with specific examples]

### Specific Recommendations
[Prioritized, actionable list of improvements]

## Quick Reference Checklist

**Introduction**
- [ ] Hooks with the problem being solved
- [ ] Explains why it matters
- [ ] Lists learning objectives as bullet points
- [ ] Focuses on value delivered, not machinery built

**Prerequisites & Setup**
- [ ] Lists required knowledge clearly
- [ ] Uses %%capture for pip install
- [ ] Uses dotenv.load_dotenv() not os.environ
- [ ] Defines MODEL constant at top

**Code Quality**
- [ ] All code blocks have explanatory text before them
- [ ] No hardcoded API keys
- [ ] Comments explain "why" not "what"
- [ ] Model name defined as constant

**Conclusion**
- [ ] Maps back to learning objectives
- [ ] Summarizes what was accomplished
- [ ] Suggests ways to apply lessons

## Content Philosophy

Cookbooks are primarily action-oriented:
- **Practical focus**: Show users how to accomplish specific tasks
- **Problem-first framing**: Lead with the problem being solved
- **Builder's perspective**: Written from the user's point of view
- **Transferable knowledge**: Teach patterns that apply beyond the example
