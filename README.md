# Ko-Skills

한국어 스킬 큐레이션 라이브러리 - [SkillsMP](https://skillsmp.com/)에서 고품질 한국어 스킬을 수집하고 관리합니다.

## 기술 스택

- **Frontend**: Next.js 14 + Tailwind CSS (Cloudflare Pages)
- **Backend**: Hono + Cloudflare Workers
- **Database**: Cloudflare D1 (SQLite)
- **Cache**: Cloudflare KV
- **Package Manager**: pnpm (monorepo)

## 프로젝트 구조

```
ko-skills/
├── apps/
│   ├── web/                 # Next.js 프론트엔드
│   └── worker/              # Cloudflare Worker API
├── packages/
│   └── shared/              # 공유 타입, 스키마, 유틸리티
├── db/
│   └── migrations/          # D1 마이그레이션
├── data/
│   └── curation/            # 큐레이션 오버라이드
└── docs/
    └── architecture/        # 설계 문서
```

## 시작하기

### 사전 요구사항

- Node.js 20+
- pnpm 9+
- Cloudflare 계정 (Wrangler CLI 설정)

### 설치

```bash
# 의존성 설치
pnpm install

# 공유 패키지 빌드
pnpm --filter @ko-skills/shared build
```

### Cloudflare 리소스 생성

```bash
# D1 데이터베이스 생성
wrangler d1 create ko-skills-db

# KV 네임스페이스 생성
wrangler kv:namespace create CACHE

# wrangler.toml에 생성된 ID 업데이트
```

### 데이터베이스 마이그레이션

```bash
# 로컬 마이그레이션 적용
pnpm --filter @ko-skills/worker db:migrate

# 프로덕션 마이그레이션 적용
pnpm --filter @ko-skills/worker db:migrate:prod
```

### 개발 서버 실행

```bash
# Worker 개발 서버
pnpm dev:worker

# Web 개발 서버 (별도 터미널)
pnpm dev:web
```

## 주요 기능

- **한국어 스킬 필터링**: 선언된 언어 또는 Hangul 비율 휴리스틱으로 한국어 스킬 감지
- **품질 점수 계산**: stars, 최근 업데이트, 문서 완성도 기반 점수
- **검색**: 제목/설명 기반 검색
- **북마크**: 관심 스킬 저장
- **개인 노트**: 스킬별 메모 작성

## API 엔드포인트

| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/skills` | 스킬 목록 |
| GET | `/api/skills/:id` | 스킬 상세 |
| GET | `/api/search` | 검색 |
| GET/POST/DELETE | `/api/bookmarks` | 북마크 |
| GET/POST/PUT/DELETE | `/api/notes` | 노트 |

## 환경 변수

### Worker (wrangler.toml 또는 Cloudflare Dashboard)

```
SKILLSMP_API_KEY=<your-api-key>
SKILLSMP_API_URL=https://api.skillsmp.com/skills
```

### Web (.env.local)

```
NEXT_PUBLIC_API_URL=http://localhost:8787
```

## 배포

### Worker 배포

```bash
pnpm --filter @ko-skills/worker deploy
```

### Pages 배포

GitHub 연결 후 Cloudflare Pages에서 자동 배포 설정:

- Build command: `pnpm --filter @ko-skills/web build`
- Build output: `apps/web/.next`
- Root directory: `/`

## 라이선스

MIT
