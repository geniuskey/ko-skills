---
name: metabase-malli-schemas
description: "Add Malli schemas to API endpoints in Metabase. Use when adding route params, query params, request bodies, or response schemas to Clojure API endpoints."
---

# Metabase Malli Schema Guide

Add Malli schemas uniformly to Metabase API endpoints.

## Quick Checklist

1. Route params have schemas?
2. Query params have schemas?
3. Request body has schema?
4. Response has schema?
5. Using correct schema types?

## Basic Structure

```clojure
(mr/def ::item-id ms/PositiveInt)

(defendpoint GET "/:id"
  "Get an item by ID"
  [{:keys [id]} :- [:map [:id ::item-id]]
   {:keys [include-details]} :- [:map [:include-details {:optional true} :boolean]]
   _body :- [:map]
   :as _request]
  {:status 200
   :body (get-item id include-details)})
```

## Common Schema Types

### From `ms` namespace
- `ms/PositiveInt`
- `ms/NonBlankString`
- `ms/BooleanValue`
- `ms/KeywordOrString`

### Built-in Malli
- `:enum` - Fixed values
- `:maybe` - Nullable
- `:sequential` - Arrays
- `:map` - Objects

## Parameter Types

| Type | Schema Location |
|------|-----------------|
| Route params | First destructuring |
| Query params | Second destructuring |
| Request body | `_body` binding |
| Response | Return value |

## Common Pitfalls

1. Forgetting `:maybe` for nullable fields
2. Wrong validation timing (request vs response)
3. Missing `:optional` for optional params
4. Using `default` instead of `db_default`

## Validation Timing

- **Request params**: Validate after JSON parsing
- **Response schemas**: Validate before JSON serialization
