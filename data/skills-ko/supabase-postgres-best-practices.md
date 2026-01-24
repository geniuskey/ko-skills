---
name: Supabase Postgres 모범 사례
description: "8개 카테고리 34개 규칙으로 구성된 Postgres 성능 최적화 가이드. 쿼리 최적화, 커넥션 풀링, RLS, 스키마 설계 등을 다룹니다."
---

# Supabase Postgres 모범 사례

Supabase에서 관리하는 Postgres 성능 최적화 가이드입니다.
8개 카테고리에 걸쳐 34개의 규칙이 있으며, 영향도에 따라 우선순위가 지정되어 있습니다.

## 적용 시점

다음 작업 시 이 가이드라인을 참조하세요:
- SQL 쿼리 작성 또는 스키마 설계
- 인덱스 구현 또는 쿼리 최적화
- 데이터베이스 성능 문제 검토
- 커넥션 풀링 또는 스케일링 구성
- Postgres 특화 기능 최적화
- Row-Level Security (RLS) 작업

## 우선순위별 규칙 카테고리

| 우선순위 | 카테고리 | 영향도 | 접두사 |
|----------|----------|--------|--------|
| 1 | 쿼리 성능 | CRITICAL | `query-` |
| 2 | 커넥션 관리 | CRITICAL | `conn-` |
| 3 | 보안 & RLS | CRITICAL | `security-` |
| 4 | 스키마 설계 | HIGH | `schema-` |
| 5 | 동시성 & 락킹 | MEDIUM-HIGH | `lock-` |
| 6 | 데이터 접근 패턴 | MEDIUM | `data-` |
| 7 | 모니터링 & 진단 | LOW-MEDIUM | `monitor-` |
| 8 | 고급 기능 | LOW | `advanced-` |

## 주요 규칙 요약

### 1. 쿼리 성능 (CRITICAL)

**누락된 인덱스 식별**
```sql
-- 잘못된 예: 인덱스 없이 WHERE 절 사용
SELECT * FROM orders WHERE customer_id = 123;

-- 올바른 예: 인덱스 생성
CREATE INDEX idx_orders_customer_id ON orders(customer_id);
```

**복합 인덱스 사용**
```sql
-- 다중 컬럼 쿼리에 복합 인덱스 사용
CREATE INDEX idx_orders_customer_date
ON orders(customer_id, created_at DESC);
```

### 2. 커넥션 관리 (CRITICAL)

**커넥션 풀링 사용**
- PgBouncer를 통한 커넥션 풀링 권장
- Supabase는 기본적으로 PgBouncer 제공

**유휴 타임아웃 설정**
```sql
-- 유휴 커넥션 타임아웃 설정
SET idle_in_transaction_session_timeout = '30s';
```

### 3. 보안 & RLS (CRITICAL)

**Row-Level Security 기본**
```sql
-- RLS 활성화
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- 정책 생성
CREATE POLICY "Users can view own documents"
ON documents FOR SELECT
USING (auth.uid() = user_id);
```

### 4. 스키마 설계 (HIGH)

**적절한 데이터 타입 선택**
```sql
-- 잘못된 예
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  age TEXT
);

-- 올바른 예
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  age INTEGER
);
```

**외래 키 인덱스**
```sql
-- 외래 키에 인덱스 추가
CREATE INDEX idx_posts_user_id ON posts(user_id);
```

### 5. 동시성 & 락킹 (MEDIUM-HIGH)

**짧은 트랜잭션 유지**
```sql
-- 트랜잭션을 짧게 유지
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
COMMIT;
```

**SKIP LOCKED 사용**
```sql
-- 작업 큐에서 락 충돌 방지
SELECT * FROM jobs
WHERE status = 'pending'
FOR UPDATE SKIP LOCKED
LIMIT 1;
```

### 6. 데이터 접근 패턴 (MEDIUM)

**N+1 문제 방지**
```sql
-- 잘못된 예: N+1 쿼리
-- 각 주문에 대해 고객 정보를 별도로 조회

-- 올바른 예: JOIN 사용
SELECT o.*, c.name
FROM orders o
JOIN customers c ON o.customer_id = c.id;
```

**커서 기반 페이지네이션**
```sql
-- OFFSET 대신 커서 기반 페이지네이션 사용
SELECT * FROM posts
WHERE created_at < '2024-01-01'
ORDER BY created_at DESC
LIMIT 20;
```

### 7. 모니터링 & 진단 (LOW-MEDIUM)

**EXPLAIN ANALYZE 사용**
```sql
EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 123;
```

**pg_stat_statements 활용**
```sql
SELECT query, calls, mean_exec_time, total_exec_time
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 10;
```

### 8. 고급 기능 (LOW)

**JSONB 인덱싱**
```sql
-- GIN 인덱스로 JSONB 쿼리 최적화
CREATE INDEX idx_data_gin ON products USING GIN (data);
```

**전문 검색 (Full-Text Search)**
```sql
-- tsvector 컬럼과 GIN 인덱스 사용
CREATE INDEX idx_search ON articles USING GIN (to_tsvector('korean', content));
```

## 참고 자료

- [PostgreSQL 공식 문서](https://www.postgresql.org/docs/)
- [Supabase 데이터베이스 가이드](https://supabase.com/docs/guides/database)
- [Supabase RLS 가이드](https://supabase.com/docs/guides/auth/row-level-security)
