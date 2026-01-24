---
name: dify-frontend-testing
description: "Dify 프론트엔드용 Vitest + React Testing Library 테스트 생성 가이드입니다. 테스팅, spec 파일, 커버리지, 테스트 작성/리뷰 요청 시 트리거됩니다."
---

# Dify 프론트엔드 테스팅

Vitest와 React Testing Library를 사용한 고품질 프론트엔드 테스트 생성입니다.

## 기술 스택

- Vitest 4.0.16 (테스트 러너)
- React Testing Library 16.0 (컴포넌트 테스팅)
- jsdom (테스트 환경)
- nock 14.0 (HTTP 모킹)
- TypeScript 5.x

## 명령어

```bash
pnpm test              # 모든 테스트 실행
pnpm test:watch        # 감시 모드
pnpm test:coverage     # 커버리지 리포트
pnpm analyze-component <path>  # 복잡도 분석
```

## 테스팅 워크플로우

**중요: 다중 파일 디렉토리는 한 번에 하나씩.**

복잡도 순 처리:
1. 유틸리티
2. 훅
3. 단순 컴포넌트
4. 복잡한 컴포넌트
5. 통합 테스트

## 핵심 원칙

- **AAA 패턴**: Arrange, Act, Assert
- **블랙박스 테스팅**: 구현이 아닌 동작 테스트
- **테스트당 하나의 동작** (의미 있는 명명)
- **통합 테스팅 선호**
- 실제 컴포넌트 임포트; 외부 의존성만 모킹

## 필수 테스트 시나리오

| 컴포넌트 기능 | 테스트 필요 |
|--------------|------------|
| 렌더링 | 항상 |
| Props 검증 | 항상 |
| 엣지 케이스 | 항상 |
| 상태 관리 | 있는 경우 |
| 이펙트 | 있는 경우 |
| 이벤트 핸들러 | 있는 경우 |

## 커버리지 목표

- 함수: 100%
- 문장: 100%
- 브랜치: >95%
- 라인: >95%
