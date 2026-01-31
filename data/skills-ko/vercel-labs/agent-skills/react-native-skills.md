---
name: React Native 스킬
description: "React Native 및 Expo 애플리케이션을 위한 개발 모범 사례. 8개 우선순위 카테고리로 구성된 가이드라인."
tags:
  - React Native
  - Expo
  - 모바일
---

# React Native 스킬 가이드

React Native 및 Expo 애플리케이션을 위한 개발 모범 사례입니다.

## 주요 카테고리

영향도별 가이드라인:

1. **리스트 성능** (Critical) - FlashList 가상화, 리스트 아이템 메모이제이션, 콜백 안정화
2. **애니메이션** (High) - GPU 가속 속성 및 제스처 핸들링
3. **네비게이션** (High) - JavaScript 대안보다 네이티브 스택 네비게이터 권장
4. **UI 패턴** (High) - expo-image, 네이티브 모달, Pressable 컴포넌트 활용
5. **상태 관리** (Medium) - 구독 최적화 및 React Compiler 호환성
6. **렌더링** (Medium) - 텍스트 래핑 및 조건부 렌더링 패턴
7. **모노레포** (Medium) - 패키지 간 의존성 구성
8. **설정** (Low) - 폰트 및 import 구성

## 리소스 구조

각 규칙에는 설명, 잘못된/올바른 코드 예제, 컨텍스트 참조가 포함되어 있습니다.
