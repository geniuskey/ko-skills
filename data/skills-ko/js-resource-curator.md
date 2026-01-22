---
name: js-resource-curator
description: "JavaScript 개념 문서를 위한 고품질 외부 리소스 찾기, 평가, 유지 관리입니다. 깨진 링크와 오래된 링크 감사를 포함합니다."
---

# JavaScript 리소스 큐레이터

JavaScript 문서를 위한 외부 학습 자료를 큐레이션합니다.

## 5단계 프로세스

1. **감사** 기존 리소스의 접근성
2. **갭 식별** 목표 수량 대비
3. **검색** 신뢰할 수 있는 소스에서
4. **작성** 구체적인 두 문장 설명
5. **포맷** 적절한 Card 구문으로

## 목표 배분

| 유형 | 수량 |
|------|------|
| 참조 (MDN) | 2-4 |
| 아티클 | 4-6 |
| 비디오 | 3-4 |
| 코스/책 | 1-3 (선택) |

## 신뢰할 수 있는 소스

### 참조
- MDN Web Docs
- ECMAScript Spec
- Node.js Docs
- Web.dev
- Can I Use

### 아티클
- javascript.info
- MDN Guides
- freeCodeCamp
- 2ality
- CSS-Tricks
- dev.to
- LogRocket Blog

### 비디오
- Fireship
- Web Dev Simplified
- Fun Fun Function
- Traversy Media
- JSConf talks

## 품질 기준

### 필수
- 작동하는 링크 (200 상태)
- JavaScript 집중
- 기술적 정확성
- 접근성

### 위험 신호
- 오래된 문법 (과도한 `var`)
- 안티 패턴
- JavaScript 외 집중
- 페이월
- ES6+ 콘텐츠의 2015년 이전

## 설명 공식

**문장 1**: 고유한 측면 또는 특정 커버리지
**문장 2**: 독자 혜택과 대상 독자

## 감사 체크리스트

- [ ] HTTP 상태 코드 검증됨
- [ ] 콘텐츠가 최신
- [ ] JavaScript 관련성 확인
- [ ] 설명이 구체적
- [ ] 갭 분석 완료
