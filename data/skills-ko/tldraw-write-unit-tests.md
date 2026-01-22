---
name: tldraw-write-unit-tests
description: "Vitest를 사용한 tldraw SDK 유닛 및 통합 테스트 작성입니다. TestEditor 사용법, 어설션 패턴, 워크스페이스 구성을 다룹니다."
---

# tldraw 유닛 테스팅 (Vitest)

tldraw SDK용 유닛 및 통합 테스트 작성입니다.

## 테스트 구성

- 유닛 테스트: 소스 옆에 `.test.ts`
- 통합 테스트: `src/test/` 디렉토리

## 워크스페이스 선택

| 워크스페이스 | 용도 |
|-------------|------|
| `packages/editor` | 코어 기능, 지오메트리, 매니저 |
| `packages/tldraw` | 기본 셰이프/도구가 필요한 테스트 |

## TestEditor 사용법

```typescript
import { TestEditor } from '../TestEditor'

describe('Feature', () => {
  let editor: TestEditor

  beforeEach(() => {
    editor = new TestEditor()
  })

  afterEach(() => {
    editor.dispose()
  })

  it('creates shapes', () => {
    editor.createShapes([{ type: 'geo' }])
    expect(editor.currentPageShapes.length).toBe(1)
  })
})
```

## 일반 메서드

### 포인터 시뮬레이션
```typescript
editor.pointerDown(100, 100)
editor.pointerMove(200, 200)
editor.pointerUp()
```

### 키보드 이벤트
```typescript
editor.keyDown('Shift')
editor.keyUp('Shift')
```

### 상태 어설션
```typescript
editor.expectToBeIn('select.idle')
```

## 어설션 패턴

```typescript
// 부분 매칭
expect(shape).toMatchObject({ x: 100 })

// 부동소수점 비교
expect(value).toCloselyMatchObject({ x: 100.001 }, 0.01)
```

## 모킹

```typescript
const spy = vi.spyOn(editor, 'method')
// ... 테스트
spy.mockRestore()
```

## 실행

```bash
cd packages/tldraw && yarn test run
yarn test -- --grep "pattern"
```
