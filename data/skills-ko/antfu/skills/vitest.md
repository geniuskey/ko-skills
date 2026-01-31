---
name: Vitest 모범 사례
description: "Vite 기반의 빠른 단위 테스트 프레임워크. Jest 호환 API 제공. 테스트 작성, 모킹, 커버리지 설정 시 사용."
tags:
  - Vitest
  - 테스트
  - Vite
---

# Vitest 모범 사례

Vitest는 Vite 기반의 차세대 테스팅 프레임워크입니다. 설정 없이 네이티브 ESM, TypeScript, JSX를 지원하는 Jest 호환 API를 제공합니다.

> Vitest 3.x 기반

## 주요 특징

- **Vite 네이티브**: HMR과 같은 빠른 테스트 업데이트를 위해 Vite의 변환 파이프라인 사용
- **Jest 호환**: 대부분의 Jest 테스트 스위트를 그대로 대체 가능
- **스마트 워치 모드**: 모듈 그래프 기반으로 영향받은 테스트만 재실행
- **네이티브 ESM, TypeScript, JSX** 설정 없이 지원
- **멀티스레드 워커**로 병렬 테스트 실행
- **V8 또는 Istanbul**을 통한 내장 커버리지

## 핵심 주제

| 주제 | 설명 |
|------|------|
| 설정 | Vitest와 Vite 설정 통합, defineConfig 사용법 |
| Test API | test/it 함수, skip, only, concurrent 같은 수정자 |
| Describe API | 테스트 그룹화를 위한 describe/suite |
| Expect API | toBe, toEqual 등의 단언문과 매처 |
| 훅 | beforeEach, afterEach, beforeAll, afterAll |

## 기능

| 주제 | 설명 |
|------|------|
| 모킹 | vi 유틸리티로 함수, 모듈, 타이머, 날짜 모킹 |
| 스냅샷 | toMatchSnapshot과 인라인 스냅샷으로 스냅샷 테스팅 |
| 커버리지 | V8 또는 Istanbul 프로바이더로 코드 커버리지 |
| 테스트 컨텍스트 | 테스트 픽스처, context.expect, test.extend |
| 동시성 | 동시 테스트, 병렬 실행, 샤딩 |

## 고급

- **Vi 유틸리티**: mock, spyOn, 가짜 타이머, hoisted, waitFor를 위한 vi 헬퍼
- **환경**: 테스트 환경 - node, jsdom, happy-dom, 커스텀
- **타입 테스팅**: expectTypeOf와 assertType으로 타입 레벨 테스팅
- **프로젝트**: 멀티 프로젝트 워크스페이스, 프로젝트별 다른 설정
