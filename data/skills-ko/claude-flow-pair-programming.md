---
name: 페어 프로그래밍
description: 다중 모드(드라이버/네비게이터/스위치), 실시간 검증, 품질 모니터링, 종합 테스팅을 갖춘 AI 지원 페어 프로그래밍. TDD, 디버깅, 리팩토링, 학습 세션을 지원합니다.
---

# 페어 프로그래밍

지능적인 역할 관리와 실시간 품질 모니터링을 갖춘 협업 AI 페어 프로그래밍.

## 이 스킬이 하는 일

다중 협업 모드, 지속적인 검증, 통합 테스팅을 지원하는 AI 지원 전문 페어 프로그래밍 기능을 제공합니다.

**핵심 기능:**
- **다중 모드**: 드라이버, 네비게이터, 스위치, TDD, 리뷰, 멘토, 디버그
- **실시간 검증**: 실패 시 롤백과 함께 자동 품질 점수화
- **역할 관리**: 드라이버/네비게이터 역할 간 원활한 전환
- **테스팅 통합**: 테스트 자동 생성, 커버리지 추적

## 빠른 시작

### 기본 세션
```bash
claude-flow pair --start
```

### TDD 세션
```bash
claude-flow pair --start --mode tdd --test-first --coverage 90
```

## 사용 가능한 모드

### 드라이버 모드
당신이 코드를 작성하고 AI가 가이드를 제공합니다.
```bash
claude-flow pair --start --mode driver
```

**명령어:**
- `/suggest` - 구현 제안 받기
- `/review` - 코드 리뷰 요청
- `/explain` - 설명 요청

### 네비게이터 모드
AI가 코드를 작성하고 당신이 방향을 제시합니다.
```bash
claude-flow pair --start --mode navigator
```

**명령어:**
- `/implement` - 구현 지시
- `/refactor` - 리팩토링 요청
- `/test` - 테스트 생성

### 스위치 모드
일정 간격으로 역할을 자동 전환합니다.
```bash
claude-flow pair --start --mode switch --interval 10m
```

### TDD 모드
테스트 주도 개발 워크플로우.
```bash
claude-flow pair --start --mode tdd --test-first
```

### 디버그 모드
문제 해결에 집중합니다.
```bash
claude-flow pair --start --mode debug --verbose
```

## 세션 내 명령어

### 코드 명령어
- `/explain` - 코드 설명
- `/suggest` - 제안 받기
- `/implement <설명>` - 구현 요청
- `/refactor` - 코드 리팩토링
- `/optimize` - 성능 최적화

### 테스팅 명령어
- `/test` - 테스트 실행
- `/test-gen` - 테스트 생성
- `/coverage` - 커버리지 확인

### 리뷰 명령어
- `/review` - 코드 리뷰
- `/security` - 보안 분석
- `/perf` - 성능 분석

### 역할 명령어
- `/switch` - 역할 전환
- `/mode <타입>` - 모드 변경

## 세션 관리

```bash
# 상태 확인
claude-flow pair --status

# 세션 종료
claude-flow pair --end --save --report

# 히스토리 보기
claude-flow pair --history
```

## 품질 메트릭

### 진실 점수 임계값
- 오류: < 0.90
- 경고: 0.90 - 0.95
- 양호: 0.95 - 0.98
- 우수: > 0.98

### 커버리지 임계값
- 오류: < 70%
- 경고: 70% - 80%
- 양호: 80% - 90%
- 우수: > 90%

## 모범 사례

1. **명확한 목표** - 세션 목표를 미리 정의
2. **적절한 모드** - 작업 유형에 따라 선택
3. **검증 활성화** - 중요한 코드 경로에 대해
4. **정기적인 테스팅** - 지속적으로 품질 유지
5. **정기적인 휴식** - 45-60분마다 휴식
