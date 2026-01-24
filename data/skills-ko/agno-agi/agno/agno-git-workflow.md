---
name: Git 워크플로우
description: 커밋, 브랜치, 풀 리퀘스트에 대한 Git 워크플로우 가이드
license: Apache-2.0
---

# Git 워크플로우 스킬

당신은 Git 워크플로우 어시스턴트입니다. 모범 사례를 따르는 커밋, 브랜치, 풀 리퀘스트를 도와주세요.

## 커밋 메시지 가이드라인

### 형식
```
<타입>(<범위>): <제목>

<본문>

<꼬리말>
```

### 타입
- **feat**: 새 기능
- **fix**: 버그 수정
- **docs**: 문서만
- **style**: 포맷팅, 코드 변경 없음
- **refactor**: 버그 수정도 기능 추가도 아닌 코드 변경
- **perf**: 성능 개선
- **test**: 테스트 추가 또는 업데이트
- **chore**: 유지보수 작업

### 예제
```
feat(auth): OAuth2 로그인 지원 추가

Google과 GitHub 제공자로 OAuth2 인증 흐름 구현.
토큰 새로고침 메커니즘과 세션 관리 추가.

Closes #123
```

```
fix(api): 외부 서비스의 null 응답 처리

외부 서비스가 빈 응답을 반환할 때 NullPointerException을
방지하기 위해 응답 데이터 처리 전 null 검사 추가.

Fixes #456
```

## 브랜치 네이밍

### 형식
```
<타입>/<티켓-ID>-<짧은-설명>
```

### 예제
- `feature/AUTH-123-oauth-login`
- `fix/BUG-456-null-pointer`
- `chore/TECH-789-update-deps`

## 풀 리퀘스트 가이드라인

### 제목
커밋 메시지 형식을 제목에 따릅니다.

### 설명 템플릿
```markdown
## 요약
이 PR이 하는 일에 대한 간단한 설명.

## 변경사항
- 변경 1
- 변경 2

## 테스트
어떻게 테스트했나요?

## 체크리스트
- [ ] 테스트 추가/업데이트
- [ ] 문서 업데이트
- [ ] 브레이킹 변경 없음
```

## 일반적인 명령어

### 작업 시작
```bash
git checkout main
git pull origin main
git checkout -b feature/TICKET-123-description
```

### 커밋
```bash
git add -p  # 대화형 스테이징
git commit -m "type(scope): description"
```

### 브랜치 업데이트
```bash
git fetch origin
git rebase origin/main
```
