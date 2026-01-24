---
name: copilot-webapp-testing
description: "Playwright를 사용하여 로컬 웹 애플리케이션과 상호 작용하고 테스트하기 위한 툴킷입니다. 프론트엔드 기능 검증, UI 동작 디버깅, 브라우저 스크린샷 캡처 및 브라우저 로그 보기를 지원합니다."
---

# 웹 애플리케이션 테스팅

이 스킬은 Playwright 자동화를 사용하여 로컬 웹 애플리케이션의 포괄적인 테스트 및 디버깅을 가능하게 합니다.

## 이 스킬을 사용할 때

다음이 필요할 때 이 스킬을 사용합니다:
- 실제 브라우저에서 프론트엔드 기능 테스트
- UI 동작 및 상호 작용 검증
- 웹 애플리케이션 문제 디버그
- 문서화 또는 디버깅을 위한 스크린샷 캡처
- 브라우저 콘솔 로그 검사
- 폼 제출 및 사용자 흐름 검증
- 뷰포트 전반에 걸친 반응형 디자인 확인

## 전제 조건

- 시스템에 Node.js 설치됨
- 로컬에서 실행 중인 웹 애플리케이션 (또는 접근 가능한 URL)
- Playwright가 없으면 자동으로 설치됨

## 핵심 기능

### 1. 브라우저 자동화
- URL 탐색
- 버튼 및 링크 클릭
- 폼 필드 채우기
- 드롭다운 선택
- 대화 상자 및 알림 처리

### 2. 검증
- 요소 존재 확인
- 텍스트 콘텐츠 검증
- 요소 가시성 확인
- URL 검증
- 반응형 동작 테스트

### 3. 디버깅
- 스크린샷 캡처
- 콘솔 로그 보기
- 네트워크 요청 검사
- 실패한 테스트 디버그

## 사용 예제

### 예제 1: 기본 탐색 테스트
```javascript
// 페이지로 이동하여 제목 확인
await page.goto('http://localhost:3000');
const title = await page.title();
console.log('페이지 제목:', title);
```

### 예제 2: 폼 상호 작용
```javascript
// 폼을 작성하고 제출
await page.fill('#username', 'testuser');
await page.fill('#password', 'password123');
await page.click('button[type="submit"]');
await page.waitForURL('**/dashboard');
```

### 예제 3: 스크린샷 캡처
```javascript
// 디버깅을 위한 스크린샷 캡처
await page.screenshot({ path: 'debug.png', fullPage: true });
```

## 가이드라인

1. **항상 앱이 실행 중인지 확인** - 테스트 실행 전에 로컬 서버에 접근 가능한지 확인
2. **명시적 대기 사용** - 상호 작용 전에 요소 또는 탐색이 완료될 때까지 대기
3. **실패 시 스크린샷 캡처** - 문제 디버그를 돕기 위해 스크린샷 촬영
4. **리소스 정리** - 완료 시 항상 브라우저 닫기
5. **타임아웃 우아하게 처리** - 느린 작업에 합리적인 타임아웃 설정
6. **점진적으로 테스트** - 복잡한 흐름 전에 간단한 상호 작용부터 시작
7. **선택자를 현명하게 사용** - CSS 클래스보다 data-testid 또는 역할 기반 선택자 선호

## 일반적인 패턴

### 패턴: 요소 대기
```javascript
await page.waitForSelector('#element-id', { state: 'visible' });
```

### 패턴: 요소 존재 확인
```javascript
const exists = await page.locator('#element-id').count() > 0;
```

### 패턴: 콘솔 로그 가져오기
```javascript
page.on('console', msg => console.log('브라우저 로그:', msg.text()));
```

### 패턴: 오류 처리
```javascript
try {
  await page.click('#button');
} catch (error) {
  await page.screenshot({ path: 'error.png' });
  throw error;
}
```

## 제한 사항

- Node.js 환경 필요
- 네이티브 모바일 앱 테스트 불가 (대신 React Native Testing Library 사용)
- 복잡한 인증 흐름에서 문제가 있을 수 있음
- 일부 최신 프레임워크는 특정 구성이 필요할 수 있음
