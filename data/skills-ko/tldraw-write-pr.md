---
name: tldraw-write-pr
description: "Conventional Commits 형식을 따르는 tldraw PR 생성 가이드입니다. PR 제목, 본문 구조, 릴리스 노트 가이드라인을 다룹니다."
---

# tldraw Pull Request 표준

tldraw 규칙을 따르는 PR 생성입니다.

## PR 제목 형식

Conventional Commits 사용: `<type>(<scope>): <description>`

### 유형

| 유형 | 용도 |
|------|------|
| feat | 새 기능 |
| fix | 버그 수정 |
| docs | 문서 |
| refactor | 코드 재구조화 |
| perf | 성능 |
| test | 테스팅 |
| chore | 유지보수 |

### 예시
```
feat(editor): add undo stack limit
fix(shapes): correct arrow binding position
docs(api): update createShapes reference
```

## PR 본문 구조

```markdown
## Description

[목표]를 위해 이 PR은 [변경사항]을 수행합니다.

## Change Type

- [ ] `sdk` — public SDK 변경
- [ ] `dotcom` — dotcom 변경
- [ ] `internal` — 내부 변경만

## Test Plan

1. 검증 단계
2. 다른 단계

## Release Notes

에디터 옵션에 undo 스택 제한 설정 추가.
```

## 가이드라인

- 설명은 구체적으로 (일반적인 문구 금지)
- 변경 유형 체크박스 정확히 하나
- 수동 테스트 단계 권장
- 릴리스 노트는 명령형
- 내부 전용 변경은 릴리스 노트 생략
- API 변경 시 API 섹션 추가

## 제한사항

- PR이 Claude Code와 관련되지 않으면 "Generated with Claude Code" 금지
- 제목 대문자가 아닌 문장 대문자 사용
