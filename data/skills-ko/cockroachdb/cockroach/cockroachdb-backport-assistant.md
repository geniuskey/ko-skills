---
name: CockroachDB 백포트 어시스턴트
description: 백포트 CLI 도구를 사용하여 릴리스 브랜치로 PR 백포트. 수동 해결이 필요한 병합 충돌이 있는 변경 사항 백포트 시 사용하세요.
author: cockroachdb
repo_url: https://github.com/cockroachdb/cockroach
---

# CockroachDB 백포트 어시스턴트

사용자가 풀 리퀘스트를 이전 릴리스 브랜치로 백포트하는 것을 도와줍니다. 특히 충돌 해결이 필요할 때 유용합니다.

## 백포트 CLI 도구 참조

**기본 사용법:**
```bash
backport <pull-request>...              # 전체 PR 백포트
backport <pr> -r <release>              # 특정 릴리스 타겟 (예: -r 23.2)
backport <pr> -b <branch>               # 특정 브랜치 타겟 (예: -b release-23.1.10-rc)
backport <pr> -j "justification"        # 릴리스 정당화 추가
backport <pr> -c <commit> -c <commit>   # 특정 커밋만 체리픽
backport <pr> -f                        # 강제 작업
```

**충돌 해결:**
```bash
backport --continue                     # 충돌 해결 후 재개
backport --abort                        # 진행 중인 백포트 취소
```

**일반적인 예시:**
```bash
backport 23437                          # 단순 백포트
backport 23437 -r 23.2                  # release-23.2 브랜치로
backport 23437 -j "test-only changes"   # 정당화 포함
backport 23437 -b release-23.1.10-rc    # 특정 릴리스 후보 브랜치로
```

## 워크플로우

1. **백포트 시작**: 대상 브랜치에 대해 `backport <pr> -r <release>` 실행
2. **충돌 발생 시**: 도구가 중지되고 충돌 파일 목록 표시
3. **충돌 분석**: 충돌 파일을 읽고 브랜치 간 차이점 이해
4. **충돌 해결**: 파일을 편집하여 해결한 후 `git add`
5. **계속**: `backport --continue`로 재개
6. **반복**: 더 많은 충돌이 발생하면 반복
7. **완료**: 백포트 도구가 푸시하고 PR 생성

## 충돌 해결 가이드라인

**직접 해결할 수 있는 간단한 충돌:**
- import 문 충돌
- 단순 변수 이름 변경
- 기본 포맷팅 차이
- 명확한 사소한 API 시그니처 변경

**복잡한 충돌 - 사용자에게 안내 요청:**
- 상당한 로직 변경을 포함하는 충돌
- 대상 브랜치에 존재하지 않는 종속성
- 상당한 수정이 필요한 API 변경
- 상호 의존적인 변경이 있는 여러 충돌 파일
- 대상 브랜치에 적합하지 않을 수 있는 변경

## 충돌 해결 시

1. **무엇이 충돌하는지 설명** - 관련 코드 섹션 표시
2. **왜 그런지 설명** - 이를 야기한 브랜치 간 차이점
3. **해결책 제안** - 또는 복잡한 경우 안내 요청
4. **해결 후**: `git add <files>` 후 `backport --continue`
