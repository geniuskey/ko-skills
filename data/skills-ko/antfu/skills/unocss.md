---
name: UnoCSS 모범 사례
description: "UnoCSS 즉각적인 아토믹 CSS 엔진, Tailwind CSS의 상위 집합. UnoCSS 설정, 유틸리티 규칙, 단축키 작성 시 사용."
tags:
  - UnoCSS
  - CSS
  - Tailwind
  - Atomic CSS
---

# UnoCSS 모범 사례

UnoCSS는 유연하고 확장 가능하게 설계된 즉각적인 아토믹 CSS 엔진입니다. 코어는 비의견적(un-opinionated)이며 모든 CSS 유틸리티는 프리셋을 통해 제공됩니다. Tailwind CSS의 상위 집합입니다.

> UnoCSS 66.x 기반

**중요:** UnoCSS 코드를 작성하기 전에 `uno.config.*` 또는 `unocss.config.*` 파일을 확인하여 사용 가능한 프리셋, 규칙, 단축키를 파악하세요.

## 핵심 주제

| 주제 | 설명 |
|------|------|
| 설정 | 설정 파일 구성 및 모든 설정 옵션 |
| 규칙 | CSS 유틸리티 생성을 위한 정적 및 동적 규칙 |
| 단축키 | 여러 규칙을 하나의 단축키로 결합 |
| 테마 | 색상, 브레이크포인트, 디자인 토큰을 위한 테마 시스템 |
| 변형 | hover:, dark:, 반응형 같은 변형 적용 |
| 추출 | UnoCSS가 소스 코드에서 유틸리티를 추출하는 방법 |

## 주요 프리셋

| 프리셋 | 설명 |
|--------|------|
| Preset Wind3 | Tailwind CSS v3 / Windi CSS 호환 (가장 일반적) |
| Preset Wind4 | 모던 CSS 기능이 있는 Tailwind CSS v4 호환 |
| Preset Mini | 필수 유틸리티만 있는 미니멀 프리셋 |

## 기능 프리셋

| 프리셋 | 설명 |
|--------|------|
| Preset Icons | Iconify를 사용한 순수 CSS 아이콘 |
| Preset Attributify | class 대신 HTML 속성에 유틸리티 그룹화 |
| Preset Typography | 타이포그래피 기본값을 위한 prose 클래스 |
| Preset Web Fonts | 쉬운 Google Fonts 통합 |

## 트랜스포머

- **Variant Group**: 공통 접두사를 가진 유틸리티 그룹화 단축키
- **Directives**: CSS 지시자: @apply, @screen, theme(), icon()
- **Compile Class**: 여러 클래스를 하나의 해시된 클래스로 컴파일

## 통합

- **Vite 통합**: Vite와 UnoCSS 설정
- **Nuxt 통합**: Nuxt 애플리케이션용 UnoCSS 모듈
