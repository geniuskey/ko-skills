---
name: microsoft-code-reference
description: "공식 Microsoft API 문서, 코드 샘플 및 SDK 참조에 접근합니다. 환각된 메서드를 방지하고 Azure SDK, .NET 라이브러리 및 Microsoft API의 올바른 사용을 검증합니다."
compatibility: Microsoft Learn MCP Server 필요 (https://learn.microsoft.com/api/mcp)
---

# Microsoft 코드 참조

이 MCP 스킬은 개발자가 공식 Microsoft API 문서, 코드 샘플 및 SDK 참조에 접근할 수 있게 합니다. 환각된 메서드를 방지하고 Azure SDK, .NET 라이브러리 및 Microsoft API의 올바른 사용을 검증하도록 설계되었습니다.

## 주요 기능

이 스킬은 세 가지 주요 도구를 제공합니다:

- **`microsoft_docs_search`**: 네임스페이스 정밀도로 API 메서드, 클래스 및 패키지 찾기
- **`microsoft_code_sample_search`**: 여러 언어(C#, Python, JavaScript)에서 공식 작동 코드 예제 검색
- **`microsoft_docs_fetch`**: 자세한 시그니처 및 오버로드를 위한 전체 API 참조 페이지 접근

## 주요 사용 사례

다음과 같은 경우 Microsoft SDK 코드를 검증합니다:
- 메서드 이름이 "너무 편리해" 보일 때
- SDK 버전을 혼합하고 있을 때
- 이 스킬은 더 이상 사용되지 않는 패턴 및 잘못된 메서드 시그니처와 같은 일반적인 문제를 포착합니다

## 검증 접근 방식

권장 워크플로우는 세 단계로 구성됩니다:
1. 메서드가 존재하는지 확인
2. 필요한 경우 전체 세부 정보 가져오기
3. 작동하는 샘플 찾기

이는 오래된 패턴으로 인한 오류를 방지하고 코드가 현재 SDK 사양과 일치하도록 보장합니다.

## 요구 사항

- Microsoft Learn MCP Server
- Azure 서비스, .NET 프레임워크 및 Microsoft Graph API에서 작동
