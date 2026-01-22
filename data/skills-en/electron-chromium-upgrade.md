---
name: electron-chromium-upgrade
description: "Guide for performing Chromium version upgrades in Electron. Use when working on roller/chromium/main branch to fix patch conflicts during e sync --3. Covers patch workflow, conflict resolution, and commit formatting."
---

# Electron Chromium Upgrade Guide

Guide for performing Chromium version upgrades in the Electron project.

## Phase One: Patch Sync

Repeatedly execute `e sync --3` while resolving patch conflicts until success.

### Workflow
1. Clean `.git/rr-cache` in both Electron and Chromium repos before starting
2. Run `e sync --3`
3. Resolve conflicts using `git am --continue` in target repositories
4. Export patches immediately after resolution using `e patches {target}`
5. Run `e patches all` after all conflicts resolved
6. Commit atomically

### Critical Rule
**Do not delete or skip patches unless 100% certain the patch is no longer needed.** Present difficult conflicts to users rather than deleting patches.

## Phase Two: Build Fix

Run `e build -k 999` repeatedly to fix build failures until successful.

### Workflow
1. Run `e build -k 999`
2. Fix build errors
3. Repeat until build succeeds
4. Validate with `e start --version`
5. Commit changes

### Critical Rule
**Do not delete code or features. Never comment out code as a shortcut.** All existing code must function properly.

## Error Detection

Filter build output using error detection patterns to identify issues quickly.

## Reference Files

Consult files in `references/` directory:
- Patch analysis guidelines
- Phase One commit formatting
- Phase Two commit procedures
