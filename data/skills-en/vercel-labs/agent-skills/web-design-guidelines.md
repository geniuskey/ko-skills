---
name: 웹 디자인 가이드라인
description: "Web Interface Guidelines 표준에 따라 UI 코드를 감사하는 도구. 최신 가이드라인을 가져와 코드를 분석하고 결과를 보고합니다."
tags:
  - 디자인
  - UI
  - 코드리뷰
---

# 웹 디자인 가이드라인 도구

Web Interface Guidelines 표준에 따라 UI 코드를 감사하는 도구입니다.

## 핵심 기능

3단계 프로세스로 작동:

1. **최신 가이드라인 가져오기** - 감사 전 Vercel Labs 저장소에서 최신 규칙셋 가져옴
2. **대상 파일 분석** - 지정된 코드 파일 검사 또는 사용자 입력으로 파일 선택
3. **결과 보고** - `파일:라인` 형식으로 결과 전달

## 가이드라인 소스

가이드라인은 다음에서 동적으로 가져옵니다:
`https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md`

## 사용 사례

- "내 UI 리뷰해줘"
- "접근성 확인해줘"
- "디자인 감사해줘"
- 기타 규정 준수 관련 쿼리
