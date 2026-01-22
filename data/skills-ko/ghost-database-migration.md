---
name: ghost-database-migration
description: "Ghost CMS에서 데이터베이스 마이그레이션 생성 가이드입니다. 새 테이블, 컬럼 추가 또는 Ghost의 데이터베이스 스키마 수정 시 사용합니다."
---

# Ghost 데이터베이스 마이그레이션 가이드

Ghost CMS에서 데이터베이스 마이그레이션 생성 방법입니다.

## 마이그레이션 구조

Ghost는 데이터베이스 마이그레이션에 Knex.js를 사용합니다. 마이그레이션 위치:
```
core/server/data/migrations/versions/
```

## 마이그레이션 생성

### 1. 마이그레이션 파일 생성
```javascript
// 형식: {version}.{sequence}-{description}.js
// 예시: 5.0/2024-01-15-01-add-new-column.js

const {createAddColumnMigration} = require('../../utils');

module.exports = createAddColumnMigration('table_name', 'column_name', {
    type: 'string',
    maxlength: 191,
    nullable: true,
    defaultTo: null
});
```

### 2. 일반적인 마이그레이션 유형

**컬럼 추가:**
```javascript
const {createAddColumnMigration} = require('../../utils');
module.exports = createAddColumnMigration('posts', 'custom_field', {
    type: 'text',
    nullable: true
});
```

**컬럼 삭제:**
```javascript
const {createDropColumnMigration} = require('../../utils');
module.exports = createDropColumnMigration('posts', 'deprecated_field');
```

**인덱스 추가:**
```javascript
const {addIndex} = require('../../utils');
module.exports = addIndex('posts', ['status', 'published_at']);
```

### 3. 마이그레이션 실행
```bash
# 개발 환경
yarn knex-migrator migrate

# 상태 확인
yarn knex-migrator health
```

## 모범 사례

1. **항상 마이그레이션을 되돌릴 수 있게 작성** - up과 down 함수 모두 포함
2. **MySQL과 SQLite 모두에서 테스트** - Ghost는 두 데이터베이스 모두 지원
3. **마이그레이션을 작게 유지** - 마이그레이션 파일당 하나의 변경
4. **제공된 유틸리티 사용** - 순수 Knex보다 Ghost의 마이그레이션 헬퍼 선호
