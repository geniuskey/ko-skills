---
name: FastAPI 스킬
description: FastAPI, Pydantic v2, SQLAlchemy 2.0 async로 Python API 구축. 프로젝트 구조, JWT 인증, 유효성 검사, 데이터베이스 통합을 다룹니다.
author: srbhr
repo_url: https://github.com/srbhr/Resume-Matcher
---

# FastAPI 스킬

FastAPI와 Pydantic v2, SQLAlchemy 2.0 async, JWT 인증을 위한 프로덕션 검증 패턴.

## 빠른 시작

### uv로 프로젝트 설정

```bash
uv init my-api
cd my-api
uv add fastapi[standard] sqlalchemy[asyncio] aiosqlite python-jose[cryptography] passlib[bcrypt]
uv run fastapi dev src/main.py
```

### 최소 동작 예제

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

## 프로젝트 구조 (도메인 기반)

```
my-api/
├── pyproject.toml
├── src/
│   ├── main.py              # FastAPI 앱 초기화
│   ├── config.py            # 전역 설정
│   ├── database.py          # 데이터베이스 연결
│   ├── auth/                # 인증 도메인
│   │   ├── router.py
│   │   ├── schemas.py
│   │   ├── models.py
│   │   └── service.py
│   └── items/               # 아이템 도메인
```

## 핵심 패턴

### Pydantic 스키마

```python
from pydantic import BaseModel, Field, ConfigDict

class ItemBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    price: float = Field(..., gt=0)

class ItemResponse(ItemBase):
    id: int
    model_config = ConfigDict(from_attributes=True)
```

### 데이터베이스 설정 (Async SQLAlchemy 2.0)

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

## 핵심 규칙

### 항상 해야 할 것

1. Pydantic 스키마와 SQLAlchemy 모델 분리
2. I/O 작업에 async 사용
3. Pydantic Field()로 유효성 검사
4. `Depends()`로 의존성 주입 사용

### 절대 하지 말 것

1. async 라우트에서 블로킹 호출 금지
2. 라우트에 비즈니스 로직 넣지 않기
3. 시크릿 하드코딩 금지
4. 프로덕션에서 CORS origins에 `*` 사용 금지

## 일반적인 오류 및 해결

### 422 Unprocessable Entity
- `/docs` 엔드포인트 확인 - 거기서 먼저 테스트
- JSON 구조가 스키마와 일치하는지 확인

### Async 이벤트 루프 블로킹
```python
# 잘못됨
import time
time.sleep(0.1)

# 올바름
import asyncio
await asyncio.sleep(0.1)
```
