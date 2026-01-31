---
name: Slidev 모범 사례
description: "마크다운, Vue 컴포넌트, 코드 하이라이팅, 애니메이션을 사용하여 개발자를 위한 웹 기반 슬라이드 제작."
tags:
  - Slidev
  - 프레젠테이션
  - Markdown
  - Vue
---

# Slidev - 개발자를 위한 프레젠테이션 슬라이드

Vite, Vue, Markdown 기반의 웹 슬라이드 제작 도구입니다.

## 사용 시점

- 라이브 코드 예제가 포함된 기술 프레젠테이션
- 애니메이션이 있는 구문 하이라이팅 코드 스니펫
- 인터랙티브 데모 (Monaco 에디터, 실행 가능한 코드)
- 수학 공식 (LaTeX) 또는 다이어그램 (Mermaid, PlantUML)
- 발표자 노트와 함께 프레젠테이션 녹화
- PDF, PPTX 내보내기 또는 SPA로 호스팅

## 빠른 시작

```bash
pnpm create slidev    # 프로젝트 생성
pnpm run dev          # 개발 서버 시작
pnpm run export       # PDF로 내보내기
```

## 기본 문법

```md
---
theme: default
title: 내 프레젠테이션
---

# 첫 번째 슬라이드

내용

---

# 두 번째 슬라이드

- 항목 1
- 항목 2

---
layout: center
---

# 중앙 정렬 콘텐츠
```

## 코드 블록

```md
# 코드 예제

​```ts {2-3|5}
function hello() {
  const msg = 'Hello'
  console.log(msg)

  return msg
}
​```
```

- `{2-3|5}` - 클릭 단계별 라인 하이라이팅
- `{monaco}` - 라이브 에디터
- `{monaco-run}` - 실행 가능한 코드

## 애니메이션

```md
<v-click>

클릭하면 나타남

</v-click>

<v-clicks>

- 항목 1
- 항목 2
- 항목 3

</v-clicks>
```

## 레이아웃

- `default` - 기본 레이아웃
- `center` - 중앙 정렬
- `cover` - 타이틀 슬라이드
- `two-cols` - 2단 컬럼
- `image-right` / `image-left` - 이미지 레이아웃

## 내보내기

```bash
slidev export              # PDF
slidev export --format pptx # PowerPoint
slidev build               # SPA
```
