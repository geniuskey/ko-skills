---
name: pnpm 모범 사례
description: "엄격한 의존성 해결을 가진 Node.js 패키지 매니저. pnpm 명령어, 워크스페이스 설정, 의존성 관리 시 사용."
tags:
  - pnpm
  - 패키지매니저
  - Node.js
  - 모노레포
---

# pnpm 모범 사례

pnpm은 엄격한 의존성 해결을 가진 빠르고 디스크 효율적인 패키지 매니저입니다.

> pnpm 10.x 기반

## 주요 특징

- **콘텐츠 주소 기반 저장소**: 모든 프로젝트에서 패키지 중복 제거
- **엄격한 의존성 해결**: 팬텀 의존성 방지
- **워크스페이스 지원**: 일급 모노레포 지원

## 핵심 명령어

```bash
pnpm install              # 의존성 설치
pnpm add <pkg>            # 패키지 추가
pnpm add -D <pkg>         # 개발 의존성 추가
pnpm remove <pkg>         # 패키지 제거
pnpm update               # 패키지 업데이트
pnpm run <script>         # 스크립트 실행
pnpm exec <cmd>           # 명령어 실행
pnpm dlx <pkg>            # 다운로드 후 실행
```

## 워크스페이스 명령어

```bash
pnpm -r run build         # 모든 패키지에서 실행
pnpm --filter <pkg> build # 특정 패키지에서 실행
pnpm --filter "...<pkg>"  # 패키지와 의존성에서 실행
pnpm --filter "<pkg>..."  # 패키지와 의존자에서 실행
```

## 설정

### pnpm-workspace.yaml

```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

### .npmrc

```ini
auto-install-peers=true
strict-peer-dependencies=false
```

## 기능

### 카탈로그

의존성 버전 중앙화:

```yaml
# pnpm-workspace.yaml
catalog:
  react: ^18.2.0
  typescript: ^5.0.0
```

```json
// package.json
{ "dependencies": { "react": "catalog:" } }
```

### 오버라이드

```json
{
  "pnpm": {
    "overrides": {
      "lodash": "^4.17.21"
    }
  }
}
```

### 패치

```bash
pnpm patch <pkg>           # 패치 생성
pnpm patch-commit <path>   # 패치 커밋
```

## CI 모범 사례

```yaml
# GitHub Actions
- uses: pnpm/action-setup@v4
- run: pnpm install --frozen-lockfile
```

CI 환경에서는 항상 `--frozen-lockfile`을 사용하세요.
