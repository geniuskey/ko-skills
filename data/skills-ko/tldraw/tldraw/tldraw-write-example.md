---
name: tldraw-write-example
description: "특정 기능을 보여주는 tldraw SDK 예제 생성 가이드입니다. 폴더 구조, 명명 규칙, 컴포넌트 패턴을 따릅니다."
---

# tldraw 예제 작성 가이드

tldraw SDK 저장소용 예제를 생성합니다.

## 폴더 구조

```
apps/examples/src/examples/
└── custom-canvas/
    ├── README.md           # 메타데이터
    ├── CustomCanvasExample.tsx  # 컴포넌트
    └── styles.css          # 선택사항
```

## 명명 규칙

| 요소 | 규칙 | 예시 |
|------|------|------|
| 폴더 | kebab-case | `custom-canvas` |
| 컴포넌트 | PascalCase + Example | `CustomCanvasExample.tsx` |
| CSS 파일 | kebab-case | `custom-canvas.css` |

## README 프론트매터

```yaml
---
title: Custom Canvas
component: ./CustomCanvasExample.tsx
category: configuration
priority: 3
keywords: [canvas, custom, setup]
---
```

## 유효한 카테고리

- getting-started
- configuration
- editor-api
- ui
- layout
- events
- shapes/tools
- collaboration
- data/assets
- use-cases

## 컴포넌트 구현

```tsx
import 'tldraw/tldraw.css'

export default function CustomCanvasExample() {
  return (
    <div className="tldraw__editor">
      <Tldraw />
    </div>
  )
}
```

## 모범 사례

- 시연을 최소화하고 집중
- 컨트롤 패널에 `TldrawUiButton` 사용
- 스타일은 별도 CSS 파일로 분리
- 각주 스타일의 번호 코멘트 사용
- 스타일을 위해 `tldraw/tldraw.css` 임포트
- default export 필수
