---
name: sentry-migration
description: "Guide for generating Django database migrations in Sentry. Use when adding new models, fields, indexes, or modifying database schema. Covers safe migration practices and conflict resolution."
---

# Sentry Django Migration Guide

How to generate and manage Django database migrations in Sentry.

## Creating Migrations

### Basic Command
```bash
sentry django makemigrations
```

### Target Specific App
```bash
sentry django makemigrations app_name
```

### Empty Migration (for custom work)
```bash
sentry django makemigrations --empty app_name
```

## Important Guidelines

### New Columns
Use `db_default=<value>` rather than `default=<value>`:
```python
new_field = models.CharField(db_default="value")
# For nullable columns
nullable_field = models.CharField(null=True, db_default=None)
```

### Index Creation
For larger tables, set post-deployment flag to avoid timeout:
```python
class Migration(migrations.Migration):
    is_post_deployment = True  # Index creation may exceed 5s timeout
```

### Safe Field Deletion (Two-Step Process)

**Step 1: Move to pending**
```python
SafeRemoveField(
    model_name="mymodel",
    name="field_to_remove",
    deletion_action=DeletionAction.MOVE_TO_PENDING,
)
```

**Step 2: Delete (in next deployment)**
```python
SafeRemoveField(
    model_name="mymodel",
    name="field_to_remove",
    deletion_action=DeletionAction.DELETE,
)
```

### Safe Table Deletion
Use `SafeDeleteModel` with same two-step approach.

### Renaming
Avoid direct renaming in PostgreSQL. Instead use:
- `db_column` for field names
- `Meta.db_table` for table names

## Conflict Resolution

When migration lockfile conflicts occur:
```bash
bin/update-migration <migration_name>
```

This automatically:
- Renames migrations
- Updates dependencies
- Resolves lockfile issues
