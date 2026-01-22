---
name: tldraw-write-e2e-tests
description: "tldraw용 Playwright E2E 테스트 작성 가이드입니다. 테스트 설정, 에디터 조작, UI 선택, 플랫폼별 패턴을 다룹니다."
---

# tldraw E2E 테스팅 (Playwright)

Playwright를 사용한 tldraw 엔드투엔드 테스트 작성입니다.

## 테스트 위치

- `apps/examples/e2e/`
- `apps/dotcom/client/e2e/`

## 설정 요구사항

```typescript
import { Editor } from 'tldraw'
declare const editor: Editor
declare const __tldraw_ui_event: { name: string; data?: any }
```

효율적인 테스트 격리를 위해 `beforeEach`에서 `setupOrReset` 사용.

## 핵심 상호작용 메서드

### 에디터 조작
```typescript
// 브라우저 컨텍스트에서 실행 - UI보다 빠름
await page.evaluate(() => {
  editor.createShapes([{ type: 'geo', x: 100, y: 100 }])
})
```

### UI 선택
```typescript
// 툴바 항목에 테스트 ID 사용
await page.getByTestId('tools.rectangle').click()

// 또는 fixture 사용
await toolbar.tools.rectangle.click()
```

### 메뉴 상호작용
```typescript
// 메뉴용 헬퍼 함수
await clickMenu(['edit', 'copy'])
await withMenu(['context'], async () => {
  await page.click('text=Delete')
})
```

## 테스팅 패턴

### 데이터 기반 테스트
```typescript
const shapes = ['rectangle', 'ellipse', 'arrow']
for (const shape of shapes) {
  test(`creates ${shape}`, async () => { ... })
}
```

### 플랫폼별
```typescript
const modifier = isMac ? 'Meta' : 'Control'
await page.keyboard.press(`${modifier}+C`)
```

## 헬퍼 유틸리티

- `getAllShapeTypes()` - 현재 셰이프 타입 가져오기
- `sleep(ms)` - 시간 대기
- `sleepFrames(n)` - 애니메이션 프레임 대기

## 실행

```bash
yarn e2e                      # Examples
yarn e2e-dotcom              # Dotcom
yarn e2e -- --grep "pattern" # 필터링
```
