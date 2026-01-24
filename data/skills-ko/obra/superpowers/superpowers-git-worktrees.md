---
name: Git Worktrees 사용
description: 현재 작업 공간에서 격리가 필요한 기능 작업을 시작하거나 구현 계획 실행 전에 사용 - 스마트 디렉토리 선택과 안전 검증으로 격리된 git worktree 생성
author: obra
repo_url: https://github.com/obra/superpowers
---

# Git Worktrees 사용

## 개요

Git worktree는 동일한 저장소를 공유하는 격리된 작업 공간을 생성하여 전환 없이 여러 브랜치에서 동시에 작업할 수 있게 합니다.

**핵심 원칙:** 체계적인 디렉토리 선택 + 안전 검증 = 신뢰할 수 있는 격리.

## 디렉토리 선택 프로세스

### 1. 기존 디렉토리 확인

```bash
ls -d .worktrees 2>/dev/null     # 선호 (숨김)
ls -d worktrees 2>/dev/null      # 대안
```

**발견되면:** 해당 디렉토리 사용.

### 2. CLAUDE.md/프로젝트 설정 확인

프로젝트 설정에 지정된 선호도 확인.

### 3. 사용자에게 질문

디렉토리가 없고 선호도가 지정되지 않았으면 worktree를 어디에 생성할지 질문.

## 안전 검증

**worktree 생성 전에 디렉토리가 무시되는지 반드시 확인:**

```bash
git check-ignore -q .worktrees 2>/dev/null
```

**무시되지 않으면:** 진행 전에 .gitignore에 추가하고 커밋.

## 생성 단계

### 1. 프로젝트 이름 감지

```bash
project=$(basename "$(git rev-parse --show-toplevel)")
```

### 2. Worktree 생성

```bash
git worktree add "$path" -b "$BRANCH_NAME"
cd "$path"
```

### 3. 프로젝트 설정 실행

적절한 설정 자동 감지 및 실행:
- Node.js: `npm install`
- Rust: `cargo build`
- Python: `pip install -r requirements.txt`
- Go: `go mod download`

### 4. 깨끗한 기준선 확인

worktree가 깨끗하게 시작되는지 확인하기 위해 테스트 실행.

**테스트 실패하면:** 실패 보고, 진행할지 조사할지 질문.

### 5. 위치 보고

```
Worktree 준비됨: <전체-경로>
테스트 통과 (<N>개 테스트, 0 실패)
<기능-이름> 구현 준비됨
```

## 빠른 참조

| 상황 | 조치 |
|------|------|
| `.worktrees/` 존재 | 사용 (무시 확인) |
| `worktrees/` 존재 | 사용 (무시 확인) |
| 둘 다 없음 | 사용자에게 질문 |
| 디렉토리 무시 안 됨 | .gitignore에 추가 + 커밋 |
| 기준선 중 테스트 실패 | 실패 보고 + 질문 |

## 위험 신호

**절대로:**
- 무시되는지 확인 없이 worktree 생성
- 기준선 테스트 검증 건너뛰기
- 질문 없이 실패하는 테스트로 진행
- 모호할 때 디렉토리 위치 가정
