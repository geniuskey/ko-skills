---
name: js-test-writer
description: "JavaScript 개념 문서의 코드 예제를 위한 Vitest 테스트 생성입니다. 프로젝트 규칙을 따르고 추적성을 위해 소스 라인을 참조합니다."
---

# JavaScript 개념 테스트 작성기

문서 코드 예제를 위한 포괄적인 Vitest 테스트를 생성합니다.

## 사용 시점

- 새 개념 페이지 작성 후
- 새 코드 예제 추가
- 기존 예제 업데이트
- 문서 정확성 검증

## 코드 예제 카테고리

| 카테고리 | 조치 |
|---------|------|
| 테스트 가능 | console.log와 출력 있음 → 테스트 작성 |
| DOM 특정 | document/window 사용 → 별도 DOM 테스트 파일 |
| 오류 예제 | 의도적으로 throw → `toThrow` 사용 |
| 개념적 | ASCII 다이어그램, 의사코드 → 건너뜀 |

## 테스트 파일 구조

```
tests/
├── fundamentals/           # 개념 1-6
├── functions-execution/    # 개념 7-8
├── async-javascript/       # 개념 20-22
└── advanced-topics/        # 개념 23-31
```

## 테스트 패턴 예제

### 기본 어설션
```javascript
// 라인 XX-YY에서: typeof 예제
it('should return correct type', () => {
  expect(typeof "hello").toBe("string")
})
```

### 오류 테스팅
```javascript
it('should throw TypeError', () => {
  expect(() => {
    null.property
  }).toThrow(TypeError)
})
```

### 비동기 테스팅
```javascript
it('should resolve promise', async () => {
  const promise = Promise.resolve("done")
  await expect(promise).resolves.toBe("done")
})
```

## 규칙

- vitest에서 명시적 임포트
- describe/it 중첩 패턴
- 테스트 이름은 "should"로 시작
- 파일 명명: `{concept}.test.js`
- DOM 테스트: `{concept}.dom.test.js`
- 항상 소스 라인 참조 포함

## 품질 체크리스트

- [ ] 모든 테스트 가능한 예제에 테스트 있음
- [ ] 소스 라인 참조 포함
- [ ] 비동기 테스트에 async/await 사용
- [ ] 객체 비교에 `toEqual` 사용
- [ ] 모든 테스트 통과
