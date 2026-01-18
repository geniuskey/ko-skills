# ko-skills 프로젝트 구현 계획

## 개요
SkillsMP에서 한국어 스킬을 수집하여 개인용 큐레이션 라이브러리를 구축하는 프로젝트

## Phase 1: 프로젝트 초기화 및 인프라 설정

### 1.1 모노레포 구조 생성
```
ko-skills/
├── apps/
│   ├── web/                 # Cloudflare Pages (Next.js)
│   └── worker/              # Cloudflare Worker
├── packages/
│   └── shared/              # 공유 타입, 스키마, 유틸리티
├── db/
│   └── migrations/          # D1 마이그레이션
├── data/
│   └── curation/            # 큐레이션 오버라이드
└── docs/
    └── architecture/        # 설계 문서
```

### 1.2 생성할 설정 파일
- `package.json` (루트 - pnpm workspace)
- `pnpm-workspace.yaml`
- `tsconfig.json` (루트 base config)
- `.gitignore`
- `.prettierrc`
- `.eslintrc.js`

### 1.3 각 앱/패키지 초기화
- `apps/web/package.json` - Next.js 앱
- `apps/worker/package.json` - Cloudflare Worker
- `apps/worker/wrangler.toml` - Wrangler 설정
- `packages/shared/package.json` - 공유 패키지

---

## Phase 2: 공유 패키지 (`packages/shared`)

### 2.1 Zod 스키마 정의
```typescript
// packages/shared/src/schemas/skill.ts
- SkillSchema (DB 모델)
- SkillTagSchema
- BookmarkSchema
- NoteSchema

// packages/shared/src/schemas/api.ts
- SkillsListResponseSchema
- SkillDetailResponseSchema
- SkillsMPApiResponseSchema (외부 API)
```

### 2.2 유틸리티 함수
```typescript
// packages/shared/src/utils/korean-detection.ts
- isKorean(text: string): boolean
- getHangulRatio(text: string): number

// packages/shared/src/utils/scoring.ts
- calculateQualityScore(skill: Skill): number
  - stars (log-scaled)
  - recency
  - documentation completeness
```

### 2.3 타입 정의
```typescript
// packages/shared/src/types/index.ts
- Skill, SkillTag, Bookmark, Note (Zod 추론)
- ApiResponse 타입들
```

---

## Phase 3: 데이터베이스 (`db/migrations`)

### 3.1 D1 마이그레이션 파일
```sql
-- 0001_create_skills.sql
CREATE TABLE skills (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  source_url TEXT NOT NULL,
  repo_url TEXT,
  author TEXT,
  license TEXT,
  stars INTEGER DEFAULT 0,
  last_updated_at TEXT,
  language_declared TEXT,
  is_korean INTEGER DEFAULT 0,
  quality_score REAL DEFAULT 0,
  content_hash TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 0002_create_skill_tags.sql
CREATE TABLE skill_tags (
  skill_id TEXT NOT NULL,
  tag TEXT NOT NULL,
  PRIMARY KEY (skill_id, tag),
  FOREIGN KEY (skill_id) REFERENCES skills(id)
);

-- 0003_create_bookmarks.sql
CREATE TABLE bookmarks (
  skill_id TEXT PRIMARY KEY,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (skill_id) REFERENCES skills(id)
);

-- 0004_create_notes.sql
CREATE TABLE notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  skill_id TEXT NOT NULL,
  note TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (skill_id) REFERENCES skills(id)
);

-- 인덱스
CREATE INDEX idx_skills_is_korean ON skills(is_korean);
CREATE INDEX idx_skills_quality_score ON skills(quality_score);
CREATE INDEX idx_skill_tags_tag ON skill_tags(tag);
```

---

## Phase 4: Cloudflare Worker (`apps/worker`)

### 4.1 프로젝트 구조
```
apps/worker/
├── src/
│   ├── index.ts              # 메인 엔트리
│   ├── routes/
│   │   ├── skills.ts         # /api/skills 라우트
│   │   ├── bookmarks.ts      # /api/bookmarks 라우트
│   │   └── search.ts         # /api/search 라우트
│   ├── services/
│   │   ├── skillsmp.ts       # SkillsMP API 클라이언트
│   │   ├── ingestion.ts      # 데이터 수집 로직
│   │   └── cache.ts          # KV 캐시 관리
│   └── scheduled/
│       └── ingest.ts         # Cron 핸들러
├── wrangler.toml
└── package.json
```

### 4.2 API 엔드포인트
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/skills` | 스킬 목록 (필터: lang, sort, tag) |
| GET | `/api/skills/:id` | 스킬 상세 |
| GET | `/api/search` | 검색 (q 파라미터) |
| GET | `/api/bookmarks` | 북마크 목록 |
| POST | `/api/bookmarks/:id` | 북마크 추가 |
| DELETE | `/api/bookmarks/:id` | 북마크 삭제 |
| GET | `/api/notes/:skillId` | 노트 조회 |
| POST | `/api/notes/:skillId` | 노트 추가/수정 |

### 4.3 Scheduled (Cron) 작업
```typescript
// 매일 실행: SkillsMP에서 스킬 수집
export default {
  async scheduled(event, env, ctx) {
    await ingestSkills(env);
  }
}
```

### 4.4 wrangler.toml 설정
```toml
name = "ko-skills-worker"
main = "src/index.ts"
compatibility_date = "2024-01-01"

[[d1_databases]]
binding = "DB"
database_name = "ko-skills"
database_id = "<생성 후 입력>"

[[kv_namespaces]]
binding = "CACHE"
id = "<생성 후 입력>"

[triggers]
crons = ["0 0 * * *"]  # 매일 자정

[vars]
ENVIRONMENT = "production"
```

---

## Phase 5: Cloudflare Pages (`apps/web`)

### 5.1 Next.js 프로젝트 구조
```
apps/web/
├── src/
│   ├── app/
│   │   ├── page.tsx              # 메인 (스킬 목록)
│   │   ├── skills/[id]/page.tsx  # 스킬 상세
│   │   ├── bookmarks/page.tsx    # 북마크 페이지
│   │   └── layout.tsx            # 레이아웃
│   ├── components/
│   │   ├── SkillCard.tsx
│   │   ├── SkillList.tsx
│   │   ├── SearchBar.tsx
│   │   ├── TagFilter.tsx
│   │   └── NoteEditor.tsx
│   ├── lib/
│   │   └── api.ts                # Worker API 클라이언트
│   └── hooks/
│       ├── useSkills.ts
│       └── useBookmarks.ts
├── next.config.js
├── tailwind.config.js
└── package.json
```

### 5.2 주요 UI 기능
1. **메인 페이지**
   - 한국어 스킬 목록 (기본 필터)
   - 정렬: 점수순, 별점순, 최신순
   - 태그 필터
   - 검색바

2. **스킬 상세 페이지**
   - 제목, 설명, 원본 URL (필수 표시)
   - 저자, 라이선스, 레포 링크
   - 북마크 버튼
   - 개인 노트 작성 영역

3. **북마크 페이지**
   - 북마크한 스킬 목록
   - 노트 미리보기

---

## Phase 6: 큐레이션 오버라이드 (`data/curation`)

### 6.1 overrides.yml 구조
```yaml
# data/curation/overrides.yml
skills:
  - id: "skill-123"
    force_include: true
    language_override: "ko"
    manual_score: 95
    tags:
      - "productivity"
      - "automation"

  - id: "skill-456"
    force_exclude: true
    reason: "duplicate"

  - source_url_pattern: "github.com/some-author/*"
    language_override: "ko"
```

---

## 구현 순서 (권장)

### Step 1: 기초 설정 (1일)
- [ ] 모노레포 구조 생성
- [ ] 루트 package.json, pnpm-workspace.yaml
- [ ] TypeScript, ESLint, Prettier 설정
- [ ] .gitignore

### Step 2: 공유 패키지 (1일)
- [ ] packages/shared 초기화
- [ ] Zod 스키마 정의
- [ ] 한국어 감지 유틸리티
- [ ] 품질 점수 계산 유틸리티
- [ ] 단위 테스트

### Step 3: 데이터베이스 (0.5일)
- [ ] D1 데이터베이스 생성
- [ ] 마이그레이션 파일 작성
- [ ] wrangler d1 migrations apply

### Step 4: Worker API (2일)
- [ ] Worker 프로젝트 초기화
- [ ] wrangler.toml 설정
- [ ] SkillsMP API 클라이언트
- [ ] 라우트 구현 (skills, bookmarks, notes, search)
- [ ] KV 캐싱 구현
- [ ] Cron ingestion 로직

### Step 5: 프론트엔드 (2-3일)
- [ ] Next.js 프로젝트 초기화
- [ ] Tailwind CSS 설정
- [ ] 컴포넌트 구현
- [ ] 페이지 구현
- [ ] Worker API 연동

### Step 6: 배포 및 테스트 (1일)
- [ ] Cloudflare Pages 연결
- [ ] Worker 배포
- [ ] 환경변수/시크릿 설정
- [ ] E2E 테스트

---

## 기술 스택 요약

| 영역 | 기술 |
|------|------|
| 언어 | TypeScript |
| 패키지 매니저 | pnpm |
| 프론트엔드 | Next.js 14, Tailwind CSS |
| 백엔드 | Cloudflare Workers (Hono) |
| 데이터베이스 | Cloudflare D1 (SQLite) |
| 캐시 | Cloudflare KV |
| 검증 | Zod |
| 린팅 | ESLint, Prettier |
| 테스트 | Vitest |

---

## 의존성 목록

### 루트
```json
{
  "devDependencies": {
    "typescript": "^5.3.0",
    "eslint": "^8.56.0",
    "prettier": "^3.2.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0"
  }
}
```

### packages/shared
```json
{
  "dependencies": {
    "zod": "^3.22.0"
  },
  "devDependencies": {
    "vitest": "^1.2.0"
  }
}
```

### apps/worker
```json
{
  "dependencies": {
    "hono": "^4.0.0",
    "@ko-skills/shared": "workspace:*"
  },
  "devDependencies": {
    "wrangler": "^3.28.0",
    "@cloudflare/workers-types": "^4.0.0"
  }
}
```

### apps/web
```json
{
  "dependencies": {
    "next": "^14.1.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@ko-skills/shared": "workspace:*"
  },
  "devDependencies": {
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  }
}
```

---

## 다음 단계

이 계획에 동의하시면, Step 1 (기초 설정)부터 시작하겠습니다.
