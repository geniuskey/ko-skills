---
name: resume-matcher-fastapi
description: Build Python APIs with FastAPI, Pydantic v2, and SQLAlchemy 2.0 async. Covers project structure, JWT auth, validation, and database integration.
author: srbhr
repo_url: https://github.com/srbhr/Resume-Matcher
---

# FastAPI Skill

Production-tested patterns for FastAPI with Pydantic v2, SQLAlchemy 2.0 async, and JWT authentication.

## Quick Start

### Project Setup with uv

```bash
uv init my-api
cd my-api
uv add fastapi[standard] sqlalchemy[asyncio] aiosqlite python-jose[cryptography] passlib[bcrypt]
uv run fastapi dev src/main.py
```

### Minimal Working Example

```python
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="My API")

class Item(BaseModel):
    name: str
    price: float

@app.get("/")
async def root():
    return {"message": "Hello World"}

@app.post("/items")
async def create_item(item: Item):
    return item
```

## Project Structure (Domain-Based)

```
my-api/
├── pyproject.toml
├── src/
│   ├── main.py              # FastAPI app initialization
│   ├── config.py            # Global settings
│   ├── database.py          # Database connection
│   ├── auth/                # Auth domain
│   │   ├── router.py
│   │   ├── schemas.py
│   │   ├── models.py
│   │   └── service.py
│   └── items/               # Items domain
```

## Core Patterns

### Pydantic Schemas

```python
from pydantic import BaseModel, Field, ConfigDict

class ItemBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    price: float = Field(..., gt=0)

class ItemResponse(ItemBase):
    id: int
    model_config = ConfigDict(from_attributes=True)
```

### Database Setup (Async SQLAlchemy 2.0)

```python
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker

DATABASE_URL = "sqlite+aiosqlite:///./database.db"
engine = create_async_engine(DATABASE_URL, echo=True)
async_session = async_sessionmaker(engine, expire_on_commit=False)

async def get_db():
    async with async_session() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
```

## Critical Rules

### Always Do

1. Separate Pydantic schemas from SQLAlchemy models
2. Use async for I/O operations
3. Validate with Pydantic Field()
4. Use dependency injection with `Depends()`

### Never Do

1. Never use blocking calls in async routes
2. Never put business logic in routes
3. Never hardcode secrets
4. Never use `*` in CORS origins for production

## Common Errors & Fixes

### 422 Unprocessable Entity
- Check `/docs` endpoint - test there first
- Verify JSON structure matches schema

### Async Blocking Event Loop
```python
# WRONG
import time
time.sleep(0.1)

# RIGHT
import asyncio
await asyncio.sleep(0.1)
```
