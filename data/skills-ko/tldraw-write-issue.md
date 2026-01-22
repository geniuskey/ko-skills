---
name: tldraw-write-issue
description: "tldraw 저장소용 GitHub 이슈 생성 및 관리 가이드입니다. 제목 가이드라인, 이슈 유형, 라벨, 트리아지 프로세스를 다룹니다."
---

# tldraw GitHub 이슈 관리

tldraw 저장소에서 GitHub 이슈 관리 표준입니다.

## 제목 가이드라인

- 문장 대문자 (모두 대문자 금지)
- "Bug:" 또는 "[Feature]" 같은 유형 접두사 금지
- 개선: 명령형 ("Add padding option")
- 버그: 증상 설명
- 본문 없이도 이해할 수 있게 구체적으로

## 이슈 유형

| 유형 | 설명 |
|------|------|
| Bug | 비정상 동작 |
| Feature | 새 기능 |
| Example | SDK 시연 |
| Task | 내부 작업 |

## 라벨 사용

최소화 유지 (이슈당 1-2개).

일반 라벨:
- `good first issue`
- `More Info Needed`
- `sdk`
- `dotcom`
- `a11y`
- `performance`
- `api`

## 이슈 본문 구조

### 버그 리포트
- 재현 단계
- 환경 상세
- 예상 vs 실제 동작

### 기능 요청
- 문제 진술
- 제안 솔루션
- 고려한 대안

### 예제 요청
- 시연할 API 패턴
- 사용 사례 설명

## 트리아지 프로세스

1. 새 이슈 검증
2. 적절한 유형 적용
3. 제목 정리
4. 오래된 이슈 검토
5. 유지 필요 시 "keep" 라벨 적용

## 제한사항

- 제목에 유형 접두사 금지
- 자동화 라벨 수동 적용 금지
- 관련 없는 PR에 "Generated with Claude Code" 금지
