---
name: Turborepo 모범 사례
description: "JavaScript/TypeScript용 Turborepo 모노레포 빌드 시스템. 태스크 파이프라인, 캐싱, 모노레포 구조 관리 시 사용."
tags:
  - Turborepo
  - 모노레포
  - 빌드
  - CI/CD
---

# Turborepo 모범 사례

JavaScript/TypeScript 모노레포를 위한 빌드 시스템. Turborepo는 태스크 출력을 캐시하고 의존성 그래프에 따라 병렬로 태스크를 실행합니다.

> Turborepo 2.x 기반

## 중요: 패키지 태스크, 루트 태스크 아님

**루트 태스크를 만들지 마세요. 항상 패키지 태스크를 만드세요.**

```json
// 이렇게 하세요: 각 패키지에 스크립트
// apps/web/package.json
{ "scripts": { "build": "next build", "lint": "eslint .", "test": "vitest" } }

// apps/api/package.json
{ "scripts": { "build": "tsc", "lint": "eslint .", "test": "vitest" } }
```

```json
// 루트 turbo.json에서 태스크 등록
{
  "tasks": {
    "build": { "dependsOn": ["^build"], "outputs": ["dist/**", ".next/**"] },
    "lint": {},
    "test": {}
  }
}
```

## turbo.json 설정

```json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**", "!.next/cache/**"]
    },
    "test": {
      "dependsOn": ["build"]
    },
    "lint": {},
    "dev": {
      "cache": false,
      "persistent": true
    }
  }
}
```

## 핵심 개념

### dependsOn

- `^build` - 의존성에서 먼저 build 실행
- `build` - 같은 패키지에서 먼저 build 실행
- `$TASK` - 환경 변수 참조

### outputs

캐시할 파일:
- `dist/**` - dist 폴더 포함
- `!dist/cache/**` - 캐시 제외

### inputs

캐시에 영향을 주는 파일:
- `src/**/*.ts` - TypeScript 소스
- `package.json` - 패키지 설정

## CLI 명령어

```bash
turbo run build              # build 태스크 실행
turbo run build --filter=web # 특정 패키지에서 실행
turbo run build --affected   # 영향받은 패키지만 실행
turbo run build --dry-run    # 실행 내용 미리보기
turbo run build --graph      # 태스크 그래프 시각화
```

## 원격 캐싱

```bash
turbo login
turbo link
```

또는 환경 변수 사용:
```bash
TURBO_TOKEN=xxx TURBO_TEAM=team turbo run build
```

## 모범 사례

1. 빌드 의존성에 **`^dependsOn` 사용**
2. 캐시 효과를 위해 **`outputs` 지정**
3. 타겟 실행을 위해 **`--filter` 사용**
4. CI에서 **원격 캐시 활성화**
