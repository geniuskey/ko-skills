---
name: 웹 애플리케이션 테스팅
description: "Playwright를 사용하여 로컬 웹 애플리케이션과 상호작용하고 테스트하기 위한 툴킷."
tags:
  - 테스팅
  - Playwright
  - 자동화
  - QA
  - Python
---

# 웹 애플리케이션 테스팅

서버 라이프사이클 관리와 함께 네이티브 Python Playwright 스크립트를 통해 로컬 웹 애플리케이션을 테스트하기 위한 툴킷.

## 주요 구성 요소

### 서버 관리

`with_server.py` 유틸리티가 서버 시작과 라이프사이클을 관리:

```bash
# 단일 서버
python scripts/with_server.py \
  --server "npm run dev" --port 3000 \
  -- python your_test.py

# 다중 서버
python scripts/with_server.py \
  --server "cd backend && python server.py" --port 3000 \
  --server "cd frontend && npm run dev" --port 5173 \
  -- python your_automation.py
```

## 핵심 워크플로우

### 결정 트리 접근법

1. **정적 HTML?** → 직접 검사
2. **동적 앱?** → 서버 상태 확인 후 탐색-행동

### 동적 애플리케이션의 경우

**중요: JS 실행 대기**

```python
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.goto("http://localhost:3000")
    
    # JavaScript 완전 실행 대기
    page.wait_for_load_state('networkidle')
    
    # 이제 DOM 검사 가능
    content = page.content()
    browser.close()
```

## 테스트 패턴

### 기본 페이지 테스팅

```python
def test_homepage():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto("http://localhost:3000")
        
        # 제목 확인
        assert "My App" in page.title()
        
        # 요소 존재 확인
        assert page.locator("h1").is_visible()
        
        browser.close()
```

### 폼 상호작용

```python
def test_login_form():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto("http://localhost:3000/login")
        
        # 폼 채우기
        page.fill('input[name="email"]', 'test@example.com')
        page.fill('input[name="password"]', 'password123')
        
        # 제출
        page.click('button[type="submit"]')
        
        # 네비게이션 대기
        page.wait_for_url("**/dashboard")
        
        browser.close()
```

### API 테스팅

```python
def test_api_endpoint():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        context = browser.new_context()
        page = context.new_page()
        
        # API 응답 인터셉트
        with page.expect_response("**/api/users") as response_info:
            page.goto("http://localhost:3000/users")
        
        response = response_info.value
        assert response.status == 200
        
        browser.close()
```

## 셀렉터 모범 사례

**설명적 셀렉터 선호:**

```python
# 좋음 - 의미론적 셀렉터
page.click('text=제출')
page.click('role=button[name="로그인"]')
page.fill('#email-input', 'test@example.com')

# 피할 것 - 취약한 셀렉터
page.click('.btn-primary')  # 클래스가 변경될 수 있음
page.click('div > div > button')  # 구조가 변경될 수 있음
```

## 모범 사례

1. **항상 브라우저 닫기** 실행 후
2. **`sync_playwright()` 사용** 동기 작업에
3. **네트워크 idle 대기** DOM 검사 전
4. **설명적 셀렉터 사용** (text=, role=, CSS, ID)
5. **타임아웃 우아하게 처리** try/except로
6. **실패 시 스크린샷 캡처** 디버깅용

```python
try:
    page.click('button#submit', timeout=5000)
except TimeoutError:
    page.screenshot(path='error_screenshot.png')
    raise
```
