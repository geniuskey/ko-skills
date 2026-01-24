---
name: ghost-database-migration
description: "Guide for creating database migrations in Ghost CMS. Use when adding new tables, columns, or modifying the database schema in Ghost."
---

# Ghost Database Migration Guide

How to create database migrations in Ghost CMS.

## Migration Structure

Ghost uses Knex.js for database migrations. Migrations are located in:
```
core/server/data/migrations/versions/
```

## Creating a Migration

### 1. Create Migration File
```javascript
// Format: {version}.{sequence}-{description}.js
// Example: 5.0/2024-01-15-01-add-new-column.js

const {createAddColumnMigration} = require('../../utils');

module.exports = createAddColumnMigration('table_name', 'column_name', {
    type: 'string',
    maxlength: 191,
    nullable: true,
    defaultTo: null
});
```

### 2. Common Migration Types

**Add Column:**
```javascript
const {createAddColumnMigration} = require('../../utils');
module.exports = createAddColumnMigration('posts', 'custom_field', {
    type: 'text',
    nullable: true
});
```

**Drop Column:**
```javascript
const {createDropColumnMigration} = require('../../utils');
module.exports = createDropColumnMigration('posts', 'deprecated_field');
```

**Add Index:**
```javascript
const {addIndex} = require('../../utils');
module.exports = addIndex('posts', ['status', 'published_at']);
```

### 3. Run Migrations
```bash
# Development
yarn knex-migrator migrate

# Check status
yarn knex-migrator health
```

## Best Practices

1. **Always make migrations reversible** - Include both up and down functions
2. **Test on both MySQL and SQLite** - Ghost supports both databases
3. **Keep migrations small** - One change per migration file
4. **Use provided utilities** - Prefer Ghost's migration helpers over raw Knex
