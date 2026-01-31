---
name: Pinia 모범 사례
description: "Pinia 공식 Vue 상태관리 라이브러리, 타입 안전하고 확장 가능. Vue 앱에서 스토어 정의 시 사용."
tags:
  - Pinia
  - Vue
  - 상태관리
---

# Pinia 모범 사례

Pinia는 Vue의 공식 상태관리 라이브러리로, 직관적이고 타입 안전하게 설계되었습니다. Options API와 Composition API 스타일 모두 지원합니다.

> Pinia v3.x 기반

## 핵심 권장사항

- 복잡한 로직, 컴포저블, 워처에는 **Setup 스토어 선호**
- 반응성 유지를 위해 state/getters 구조분해 시 **`storeToRefs()` 사용**
- **액션은 직접 구조분해 가능** - 스토어에 바인딩됨
- 특히 SSR에서 모듈 스코프가 아닌 **함수 내부에서 스토어 호출**
- 더 나은 개발 경험을 위해 각 스토어에 **HMR 지원 추가**
- 컴포넌트 테스트에서 모킹된 스토어를 위해 **`@pinia/testing` 사용**

## 핵심 주제

| 주제 | 설명 |
|------|------|
| 스토어 | 스토어 정의, state, getters, actions, storeToRefs, 구독 |
| 플러그인 | 커스텀 속성, state, 동작으로 스토어 확장 |
| 컴포저블 | 스토어 내에서 Vue 컴포저블 사용 (VueUse 등) |
| 스토어 조합 | 스토어 간 통신, 순환 의존성 피하기 |

## 모범 사례

| 주제 | 설명 |
|------|------|
| 테스팅 | @pinia/testing으로 단위 테스트, 모킹, 스터빙 |
| 컴포넌트 외부 | 네비게이션 가드, 플러그인, 미들웨어에서 스토어 사용 |

## 고급

- **SSR**: 서버 사이드 렌더링, 상태 하이드레이션
- **Nuxt**: Nuxt 통합, 자동 import, SSR 모범 사례
- **HMR**: 개발을 위한 핫 모듈 교체

## 스토어 예제

```ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)

  function increment() {
    count.value++
  }

  return { count, doubleCount, increment }
})
```
