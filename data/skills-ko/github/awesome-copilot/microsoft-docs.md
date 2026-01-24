---
name: microsoft-docs
description: "공식 Microsoft 문서를 쿼리하여 개념을 이해하고, 튜토리얼을 찾고, 서비스 작동 방식을 배웁니다. Azure, .NET, Microsoft 365, Windows, Power Platform 및 모든 Microsoft 기술에 사용합니다. learn.microsoft.com 및 기타 공식 Microsoft 웹사이트에서 정확하고 최신 정보를 얻습니다—아키텍처 개요, 빠른 시작, 구성 가이드, 제한 및 모범 사례."
compatibility: Microsoft Learn MCP Server 필요 (https://learn.microsoft.com/api/mcp)
---

# Microsoft 문서

## 도구

| 도구 | 용도 |
|------|---------|
| `microsoft_docs_search` | 문서 찾기—개념, 가이드, 튜토리얼, 구성 |
| `microsoft_docs_fetch` | 전체 페이지 콘텐츠 가져오기 (검색 발췌가 충분하지 않을 때) |

## 사용 시기

- **개념 이해** — "Cosmos DB 파티셔닝은 어떻게 작동하나요?"
- **서비스 학습** — "Azure Functions 개요", "Container Apps 아키텍처"
- **튜토리얼 찾기** — "빠른 시작", "시작하기", "단계별"
- **구성 옵션** — "App Service 구성 설정"
- **제한 및 할당량** — "Azure OpenAI 속도 제한", "Service Bus 할당량"
- **모범 사례** — "Azure 보안 모범 사례"

## 쿼리 효과

좋은 쿼리는 구체적입니다:

```
# ❌ 너무 광범위
"Azure Functions"

# ✅ 구체적
"Azure Functions Python v2 프로그래밍 모델"
"Cosmos DB 파티션 키 설계 모범 사례"
"Container Apps 스케일링 규칙 KEDA"
```

컨텍스트 포함:
- 관련된 경우 **버전** (`.NET 8`, `EF Core 8`)
- **작업 의도** (`빠른 시작`, `튜토리얼`, `개요`, `제한`)
- 다중 플랫폼 문서의 경우 **플랫폼** (`Linux`, `Windows`)

## 전체 페이지를 가져올 때

다음과 같은 경우 검색 후 가져오기:
- **튜토리얼** — 완전한 단계별 지침 필요
- **구성 가이드** — 모든 옵션 나열 필요
- **심층 분석** — 사용자가 포괄적인 내용 원함
- **검색 발췌가 잘림** — 전체 컨텍스트 필요

## 이 스킬을 사용하는 이유

- **정확성** — 오래될 수 있는 학습 데이터가 아닌 실시간 문서
- **완전성** — 튜토리얼에 조각이 아닌 모든 단계 포함
- **권위** — 공식 Microsoft 문서
