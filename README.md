# Ko-Skills

AI 에이전트를 위한 한국어 스킬 라이브러리 - GitHub 저장소에서 SKILL.md 파일을 수집하고 자동 번역합니다.

## 특징

- **듀얼 모드 지원**: 클라우드(정적) 또는 인트라넷(동적) 배포
- **GitHub Repo 연동**: SKILL.md 파일 자동 파싱 및 저장
- **자동 한글 번역**: OpenAI-compatible API로 영문 스킬 자동 번역
- **PWA 지원**: 오프라인 사용 및 설치 가능

## 배포 모드

| 모드 | 호스팅 | 데이터베이스 | 번역 | 사용자 제출 |
|-----|-------|------------|-----|-----------|
| **Static** | Vercel, Cloudflare Pages | JSON 파일 | 빌드 시 | ❌ |
| **Dynamic** | Docker, Node.js | SQLite | 런타임 | ✅ |

---

## 빠른 시작

### Static 모드 (클라우드 배포)

```bash
# 1. 의존성 설치
pnpm install

# 2. 빌드
pnpm --filter @ko-skills/web build

# 3. Vercel/Cloudflare Pages에 배포
```

### Dynamic 모드 (인트라넷/Docker)

```bash
# Docker Compose로 실행
docker-compose up -d

# Ollama 모델 다운로드 (번역용)
docker exec ko-skills-ollama ollama pull llama3.1:8b
```

---

## 설치 가이드 (Dynamic 모드)

### 사전 요구사항

- Node.js 20+
- pnpm 9+ 또는 Docker

### 방법 1: Docker (권장)

```bash
# 1. 저장소 클론
git clone https://github.com/geniuskey/ko-skills.git
cd ko-skills

# 2. 환경 변수 설정 (선택)
cp .env.example .env
# .env 파일 수정

# 3. Docker Compose 실행
docker-compose up -d

# 4. Ollama 모델 다운로드 (번역에 필요)
docker exec ko-skills-ollama ollama pull llama3.1:8b

# 5. 접속
open http://localhost:3000
```

### 방법 2: 직접 실행

```bash
# 1. 저장소 클론
git clone https://github.com/geniuskey/ko-skills.git
cd ko-skills

# 2. 의존성 설치
pnpm install

# 3. 환경 변수 설정
cd apps/web
cp .env.example .env.local

# .env.local 수정
MODE=dynamic
NEXT_PUBLIC_MODE=dynamic
DATABASE_URL="file:./data/ko-skills.db"
LLM_API_URL=http://localhost:11434/v1
LLM_MODEL=llama3.1:8b

# 4. 데이터베이스 초기화
pnpm run db:push

# 5. (선택) 기존 스킬 데이터 시드
pnpm run db:seed

# 6. 빌드 및 실행
pnpm run build
pnpm run start

# 7. 접속
open http://localhost:3000
```

### 방법 3: 개발 모드

```bash
# 환경 변수 설정 후
pnpm run dev
```

---

## 환경 변수

### 필수 (Dynamic 모드)

```env
# 모드 설정
MODE=dynamic
NEXT_PUBLIC_MODE=dynamic

# 데이터베이스
DATABASE_URL="file:./data/ko-skills.db"
```

### 선택

```env
# LLM API (번역용) - Ollama
LLM_API_URL=http://localhost:11434/v1
LLM_MODEL=llama3.1:8b

# LLM API (번역용) - OpenAI
LLM_API_URL=https://api.openai.com/v1
LLM_API_KEY=sk-xxx
LLM_MODEL=gpt-4

# GitHub API (Rate Limit 증가)
GITHUB_TOKEN=ghp_xxx

# 관리자 비밀번호
ADMIN_PASSWORD=your-secure-password
```

---

## 사용 방법

### GitHub Repo 추가

1. `/admin` 페이지 접속 후 로그인
2. **GitHub Repo** 탭 선택
3. SKILL.md 파일이 있는 GitHub 저장소 URL 입력
4. **추가** 클릭 → 자동으로 스킬 파싱 및 저장

### 자동 번역

1. `/admin` 페이지 → **번역** 탭
2. **5개 번역** 또는 **20개 번역** 클릭
3. LLM API를 통해 자동 한글 번역 진행

### SKILL.md 형식

저장소에 다음과 같은 SKILL.md 파일을 포함하세요:

```markdown
---
title: My Awesome Skill
description: A skill that does something awesome
author: yourname
tags: [ai, automation, coding]
license: MIT
---

# My Awesome Skill

스킬 내용을 여기에 작성...
```

---

## 프로젝트 구조

```
ko-skills/
├── apps/
│   └── web/                    # Next.js 앱
│       ├── src/
│       │   ├── app/            # 페이지 & API Routes
│       │   ├── components/     # React 컴포넌트
│       │   └── lib/
│       │       ├── data/       # 데이터 레이어 (static/dynamic)
│       │       ├── db/         # Prisma 클라이언트
│       │       └── services/   # 번역 & GitHub 서비스
│       └── prisma/             # Prisma 스키마
├── packages/
│   └── shared/                 # 공유 타입 & 유틸리티
├── docker-compose.yml          # Docker 설정
└── README.md
```

---

## API 엔드포인트 (Dynamic 모드)

| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/repos` | 외부 저장소 목록 |
| POST | `/api/repos` | 저장소 추가 |
| DELETE | `/api/repos/[id]` | 저장소 삭제 |
| POST | `/api/repos/[id]/sync` | 저장소 동기화 |
| GET | `/api/translate` | 번역 상태 |
| POST | `/api/translate` | 일괄 번역 |
| POST | `/api/translate/[id]` | 개별 스킬 번역 |

---

## 번역 API 설정

### Ollama (로컬, 무료)

```bash
# Ollama 설치
curl -fsSL https://ollama.com/install.sh | sh

# 모델 다운로드
ollama pull llama3.1:8b

# 환경 변수
LLM_API_URL=http://localhost:11434/v1
LLM_MODEL=llama3.1:8b
```

### OpenAI

```env
LLM_API_URL=https://api.openai.com/v1
LLM_API_KEY=sk-xxx
LLM_MODEL=gpt-4
```

### Azure OpenAI

```env
LLM_API_URL=https://your-resource.openai.azure.com/openai/deployments/your-deployment
LLM_API_KEY=your-key
LLM_MODEL=gpt-4
```

### vLLM / Text Generation Inference

```env
LLM_API_URL=http://localhost:8000/v1
LLM_MODEL=meta-llama/Llama-3.1-8B-Instruct
```

---

## 문제 해결

### DB 초기화 오류

```bash
# Prisma 클라이언트 재생성
cd apps/web
npx prisma generate
npx prisma db push
```

### 번역이 안 됨

1. LLM API 연결 확인: `curl http://localhost:11434/v1/models`
2. 환경 변수 확인: `LLM_API_URL`, `LLM_MODEL`
3. 로그 확인: `docker logs ko-skills`

### GitHub API Rate Limit

```env
# Personal Access Token 설정
GITHUB_TOKEN=ghp_xxx
```

---

## 라이선스

MIT

---

## 기여

1. Fork
2. Feature branch 생성 (`git checkout -b feature/amazing`)
3. 커밋 (`git commit -m 'Add amazing feature'`)
4. Push (`git push origin feature/amazing`)
5. Pull Request
