---
name: Tailwind CSS 패턴
description: 반응형 레이아웃, 카드, 네비게이션, 폼, 타이포그래피를 포함한 일반적인 웹사이트 컴포넌트를 위한 프로덕션 준비 Tailwind CSS 패턴.
author: srbhr
repo_url: https://github.com/srbhr/Resume-Matcher
---

# Tailwind CSS 컴포넌트 패턴

## 필수 패턴

```tsx
// 섹션 컨테이너
<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">

// 카드 기본
<div className="bg-card text-card-foreground rounded-lg border border-border p-6">

// 버튼 Primary
<button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">

// 반응형 그리드
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

## 간격 스케일

| 용도 | 클래스 | 결과 |
|------|--------|------|
| 좁은 간격 | `gap-2 p-2` | 8px |
| 표준 | `gap-4 p-4` | 16px |
| 편안한 | `gap-6 p-6` | 24px |
| 넓은 | `gap-8 p-8` | 32px |
| 섹션 간격 | `py-16 sm:py-24` | 64px/96px |

## 반응형 브레이크포인트

| 브레이크포인트 | 최소 너비 | 예시 |
|----------------|-----------|------|
| Base | 0px | `text-base` |
| sm | 640px | `sm:text-lg` |
| md | 768px | `md:grid-cols-2` |
| lg | 1024px | `lg:px-8` |
| xl | 1280px | `xl:max-w-7xl` |

## 버튼 패턴

```tsx
// Primary
<button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90">

// Secondary
<button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-md hover:bg-secondary/80">

// Outline
<button className="border border-border bg-transparent px-4 py-2 rounded-md hover:bg-accent">

// Ghost
<button className="bg-transparent px-4 py-2 rounded-md hover:bg-accent">
```

## 폼 인풋

```tsx
<input
  className="w-full px-3 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
  placeholder="텍스트 입력..."
/>
```

## 핵심 규칙

### 항상 해야 할 것
1. 시맨틱 색상 토큰 사용 (`bg-card`, `text-foreground`)
2. 모바일 우선 반응형 디자인 적용
3. 일관된 간격 스케일 사용
4. 인터랙션에 `transition-*` 클래스 추가

### 절대 하지 말 것
1. 원시 Tailwind 색상 사용 (`bg-blue-500`)
2. 반응형 접두사 생략
3. 간격 스케일 무작위 혼합
4. 텍스트에 고정 px 값 사용
