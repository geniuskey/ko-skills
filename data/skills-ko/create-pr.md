---
name: create-pr
description: "check-pr-title CI 검증을 통과하는 올바른 형식의 제목으로 GitHub 풀 리퀘스트를 생성합니다. PR 생성, 변경 사항 리뷰 제출, 또는 사용자가 /pr이라고 하거나 풀 리퀘스트 생성을 요청할 때 사용합니다."
---

# 풀 리퀘스트 생성

n8n의 `check-pr-title` CI 검증을 통과하는 제목으로 GitHub PR을 생성합니다.

## PR 제목 형식

```
<type>(<scope>): <summary>
```

### 타입 (필수)

| 타입       | 설명                                             | 변경 로그 |
|------------|--------------------------------------------------|-----------|
| `feat`     | 새로운 기능                                      | 포함      |
| `fix`      | 버그 수정                                        | 포함      |
| `perf`     | 성능 개선                                        | 포함      |
| `test`     | 테스트 추가/수정                                 | 제외      |
| `docs`     | 문서만 변경                                      | 제외      |
| `refactor` | 코드 변경 (버그 수정이나 기능 추가 아님)         | 제외      |
| `build`    | 빌드 시스템 또는 의존성                          | 제외      |
| `ci`       | CI 설정                                          | 제외      |
| `chore`    | 일상적인 작업, 유지보수                          | 제외      |

### 스코프 (선택사항이지만 권장)

- `API` - 공개 API 변경
- `benchmark` - 벤치마크 CLI 변경
- `core` - 코어/백엔드/비공개 API
- `editor` - 에디터 UI 변경
- `* Node` - 특정 노드 (예: `Slack Node`, `GitHub Node`)

### 요약 규칙

- 명령형 현재 시제 사용: "Added"가 아닌 "Add"
- 첫 글자 대문자
- 끝에 마침표 없음
- 티켓 ID 없음 (예: N8N-1234)
- 변경 로그에서 제외하려면 `(no-changelog)` 접미사 추가

## 단계

1. **현재 상태 확인**:
   ```bash
   git status
   git diff --stat
   git log origin/master..HEAD --oneline
   ```

2. **변경 사항 분석**하여 결정:
   - 타입: 어떤 종류의 변경인가?
   - 스코프: 어떤 패키지/영역이 영향을 받는가?
   - 요약: 변경 사항이 무엇을 하는가?

3. **필요시 브랜치 푸시**:
   ```bash
   git push -u origin HEAD
   ```

4. **PR 생성** gh CLI와 템플릿 사용:
   ```bash
   gh pr create --draft --title "<type>(<scope>): <summary>" --body "..."
   ```

## PR 본문 가이드라인

### 요약 섹션
- PR이 무엇을 하는지 설명
- 변경 사항 테스트 방법 설명
- UI 변경의 경우 스크린샷/동영상 포함

### 관련 링크 섹션
- Linear 티켓 링크: `https://linear.app/n8n/issue/[TICKET-ID]`
- 자동 종료 키워드를 사용하여 GitHub 이슈 링크:
  - `closes #123` / `fixes #123` / `resolves #123`
- 해당되는 경우 커뮤니티 포럼 게시물 링크

### 체크리스트
병합 전에 모든 항목을 처리해야 함:
- PR 제목이 규칙을 따름
- 문서 업데이트 또는 후속 티켓 생성
- 테스트 포함 (버그는 회귀 테스트, 기능은 커버리지 필요)
- 긴급 수정이 백포트가 필요한 경우 `release/backport` 라벨 추가

## 예시

### 에디터 기능
```
feat(editor): Add workflow performance metrics display
```

### 코어 버그 수정
```
fix(core): Resolve memory leak in execution engine
```

### 노드 관련 변경
```
fix(Slack Node): Handle rate limiting in message send
```

### 브레이킹 체인지 (콜론 앞에 느낌표 추가)
```
feat(API)!: Remove deprecated v1 endpoints
```

### 변경 로그 제외
```
refactor(core): Simplify error handling (no-changelog)
```

### 스코프 없음 (여러 영역에 영향)
```
chore: Update dependencies to latest versions
```

## 검증

PR 제목은 다음 패턴과 일치해야 합니다:
```
^(feat|fix|perf|test|docs|refactor|build|ci|chore|revert)(\([a-zA-Z0-9 ]+( Node)?\))?!?: [A-Z].+[^.]$
```

주요 검증 규칙:
- 타입은 허용된 타입 중 하나여야 함
- 스코프는 선택사항이지만 있으면 괄호 안에 있어야 함
- 브레이킹 체인지의 느낌표는 콜론 앞에 위치
- 요약은 대문자로 시작해야 함
- 요약은 마침표로 끝나면 안 됨
