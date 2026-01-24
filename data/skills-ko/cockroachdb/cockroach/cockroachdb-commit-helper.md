---
name: CockroachDB 커밋 헬퍼
description: CockroachDB 컨벤션을 따르는 적절한 형식의 메시지와 릴리스 노트로 git 커밋 및 PR 생성을 도와줍니다. 변경 사항 커밋이나 풀 리퀘스트 생성 시 사용하세요.
author: cockroachdb
repo_url: https://github.com/cockroachdb/cockroach
---

# CockroachDB 커밋 헬퍼

CockroachDB 컨벤션을 따르는 적절한 형식의 커밋 메시지와 릴리스 노트 생성을 도와줍니다.

## 워크플로우

1. **변경 사항 분석**: `git diff --staged` 또는 `git diff`로 수정 내용 이해
2. **패키지 접두사 결정**: 영향을 받는 주요 패키지 식별
3. **사용자에게 질문**: 이슈/에픽 번호와 릴리스 노트 카테고리 요청
4. **제목 줄 작성**: 명령형, 마침표 없음, 72자 이하
5. **본문 작성**: 이전/이후 상태, 변경이 필요한 이유 설명
6. **이슈 참조 추가**: Resolves/Epic 적절히 포함
7. **릴리스 노트 작성**: 변경 사항에 대한 명확하고 사용자 중심적인 설명
8. **커밋 생성**: 적절히 형식화된 메시지로 커밋

## 커밋 메시지 구조

```
package: 마침표 없는 명령형 제목

무엇이 변경되었는지, 왜 변경되었는지, 사용자에게
어떤 영향을 미치는지에 대한 자세한 설명. 이전에
존재했던 문제와 이 커밋이 어떻게 해결하는지 설명.

Resolves: #123
Epic: CRDB-357

Release note (category): 과거형 또는 현재형으로
사용자 대상 변경 사항 설명.
```

**핵심 요구 사항:**
- 릴리스 노트 주석 **필수** 포함 ("Release note: None"이라도)
- 이슈 또는 에픽 참조 **필수** 포함
- 제목과 본문 사이에 빈 줄 **필수**
- 영향받는 패키지/영역을 제목에 접두사로 붙이기 **권장**

## 릴리스 노트 카테고리

- `backward-incompatible change` - 안정적인 인터페이스에 대한 호환성 깨는 변경
- `enterprise change` - 엔터프라이즈 라이선스 필요 기능
- `ops change` - 운영자용 명령/엔드포인트
- `cli change` - 개발자/기여자용 명령
- `sql change` - SQL 문, 함수, 시스템 카탈로그
- `ui change` - DB 콘솔 변경
- `security update` - 보안 기능 변경
- `performance improvement` - 성능 향상
- `bug fix` - 문제 수정
- `general change` - 다른 곳에 맞지 않는 변경

## 이슈 참조
- `Resolves: #123` - PR 병합 시 이슈 자동 종료
- `See also: #456, #789` - 이슈 상호 참조
- `Epic: CRDB-357` - 에픽 링크
