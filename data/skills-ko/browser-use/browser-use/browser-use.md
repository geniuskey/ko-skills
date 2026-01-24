---
name: 브라우저 자동화
description: 웹 테스트, 폼 작성, 스크린샷, 데이터 추출을 위한 브라우저 상호작용 자동화. 웹사이트 탐색, 웹 페이지 상호작용, 폼 작성, 스크린샷 촬영 또는 웹 페이지에서 정보 추출이 필요할 때 사용합니다.
---

# browser-use CLI를 사용한 브라우저 자동화

`browser-use` 명령어는 빠르고 지속적인 브라우저 자동화를 제공합니다. 명령어 간에 브라우저 세션을 유지하여 복잡한 다단계 워크플로우를 가능하게 합니다.

## 빠른 시작

```bash
browser-use open https://example.com           # URL로 이동
browser-use state                              # 인덱스가 있는 페이지 요소 가져오기
browser-use click 5                            # 인덱스로 요소 클릭
browser-use type "Hello World"                 # 텍스트 입력
browser-use screenshot                         # 스크린샷 촬영
browser-use close                              # 브라우저 닫기
```

## 핵심 워크플로우

1. **탐색**: `browser-use open <url>` - URL 열기 (필요시 브라우저 시작)
2. **검사**: `browser-use state` - 인덱스가 있는 클릭 가능한 요소 반환
3. **상호작용**: state의 인덱스를 사용하여 상호작용
4. **확인**: `browser-use state` 또는 `browser-use screenshot`으로 작업 확인
5. **반복**: 브라우저는 명령어 간에 열린 상태 유지

## 브라우저 모드

```bash
browser-use --browser chromium open <url>      # 기본값: 헤드리스 Chromium
browser-use --browser chromium --headed open <url>  # 보이는 Chromium 창
browser-use --browser real open <url>          # 로그인 세션이 있는 사용자의 Chrome
browser-use --browser remote open <url>        # 클라우드 브라우저 (API 키 필요)
```

## 명령어

### 탐색
```bash
browser-use open <url>                    # URL로 이동
browser-use back                          # 히스토리에서 뒤로
browser-use scroll down                   # 아래로 스크롤
browser-use scroll up                     # 위로 스크롤
```

### 페이지 상태
```bash
browser-use state                         # URL, 제목, 클릭 가능한 요소 가져오기
browser-use screenshot                    # 스크린샷 촬영 (base64 출력)
browser-use screenshot path.png           # 파일로 스크린샷 저장
browser-use screenshot --full path.png    # 전체 페이지 스크린샷
```

### 상호작용 (`browser-use state`의 인덱스 사용)
```bash
browser-use click <index>                 # 요소 클릭
browser-use type "text"                   # 포커스된 요소에 텍스트 입력
browser-use input <index> "text"          # 요소 클릭 후 텍스트 입력
browser-use keys "Enter"                  # 키보드 키 전송
browser-use keys "Control+a"              # 키 조합 전송
browser-use select <index> "option"       # 드롭다운 옵션 선택
```

## 예제

### 폼 제출
```bash
browser-use open https://example.com/contact
browser-use state
# 표시: [0] input "Name", [1] input "Email", [2] textarea "Message", [3] button "Submit"
browser-use input 0 "John Doe"
browser-use input 1 "john@example.com"
browser-use input 2 "Hello, this is a test message."
browser-use click 3
browser-use state  # 성공 확인
```

## 정리

**완료 후 항상 브라우저를 닫으세요.**

```bash
browser-use close
```
