---
name: metabase-analytics-events
description: "Add product analytics events to Metabase frontend. Use when tracking user interactions with Snowplow analytics through typed event schemas."
---

# Metabase Analytics Events

Add Snowplow analytics events to track user interactions in Metabase frontend.

## Core Principle

All events must be defined in TypeScript types before use.

## Key Files

| File | Purpose |
|------|---------|
| `frontend/src/metabase-types/analytics/event.ts` | Event type definitions |
| `frontend/src/metabase-types/analytics/schema.ts` | Schema registry |
| `frontend/src/metabase/lib/analytics.ts` | Tracking utilities |
| Feature `analytics.ts` files | Feature-specific wrappers |

## SimpleEventSchema Fields

```typescript
interface SimpleEventSchema {
  event: string;           // Required: event name
  target_id?: string;      // Optional: target identifier
  triggered_from?: string; // Optional: trigger location
  duration_ms?: number;    // Optional: action duration
  result?: string;         // Optional: success/failure
  event_detail?: string;   // Optional: additional context
}
```

## Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Event names | snake_case | `dashboard_viewed` |
| Type definitions | PascalCase + Event | `DashboardViewedEvent` |
| Tracking functions | camelCase + track | `trackDashboardViewed` |

## Implementation Steps

1. Define event type in `event.ts`
2. Add to schema registry
3. Create tracking function
4. Call from component

## Critical Constraints

- No custom fields outside SimpleEventSchema
- Don't track PII or sensitive data
- Log both success and failure outcomes
- Feature tracking in dedicated `analytics.ts` files
- Type definitions consolidated centrally

## Testing

Enable browser console logging to verify event firing during development.
