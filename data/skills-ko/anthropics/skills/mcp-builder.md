---
name: MCP 서버 개발
description: "LLM이 외부 서비스와 상호작용할 수 있도록 하는 고품질 MCP(Model Context Protocol) 서버 구축 가이드."
tags:
  - MCP
  - API
  - TypeScript
  - Python
  - 통합
---

# MCP 서버 개발 가이드

잘 설계된 도구를 통해 LLM이 외부 서비스와 상호작용할 수 있는 고품질 MCP 서버를 구축합니다.

## 4단계 개발 프로세스

### 1단계: 심층 리서치 및 계획

**MCP 설계 원칙 학습:**
- API 커버리지와 워크플로우 도구 간 균형
- LLM 상호작용 패턴을 위한 설계
- 도구 세분화 계획 (너무 넓지도, 너무 좁지도 않게)

**문서 검토:**
- MCP 프로토콜 문서: `https://modelcontextprotocol.io/sitemap.xml`
- 프레임워크 문서 (TypeScript 또는 Python)
- 대상 API 문서

**언어 선택:**
- **TypeScript** (권장): 우수한 SDK 품질, 뛰어난 AI 코드 생성 지원
- **Python**: 데이터 중심 통합에 적합, FastMCP 프레임워크

### 2단계: 구현

**프로젝트 구조:**
```
my-mcp-server/
├── src/
│   ├── index.ts          # 진입점
│   ├── tools/            # 도구 구현
│   ├── clients/          # API 클라이언트
│   └── types/            # 타입 정의
├── package.json
└── tsconfig.json
```

**핵심 인프라:**
```typescript
// 에러 처리가 포함된 API 클라이언트
class ApiClient {
  async request<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        headers: { 'Authorization': `Bearer ${this.apiKey}` },
        ...options
      });
      if (!response.ok) throw new ApiError(response);
      return response.json();
    } catch (error) {
      throw this.handleError(error);
    }
  }
}
```

**도구 구현:**
```typescript
// 입력 검증에 Zod 사용
const searchSchema = z.object({
  query: z.string().describe("검색 쿼리"),
  limit: z.number().optional().default(10).describe("최대 결과 수")
});

server.tool("search", searchSchema, async ({ query, limit }) => {
  const results = await client.search(query, limit);
  return formatResults(results);
});
```

### 3단계: 검토 및 테스트

**코드 품질 체크리스트:**
- [ ] 코드 중복 제거
- [ ] 모든 도구에서 일관된 에러 처리
- [ ] 명확하고 설명적인 도구 이름
- [ ] 포괄적인 입력 검증
- [ ] 유익한 에러 메시지

**빌드 및 테스트:**
```bash
# TypeScript
npm run build
npm run test

# MCP Inspector로 테스트
npx @modelcontextprotocol/inspector
```

### 4단계: 평가 생성

LLM 효과를 테스트하기 위한 복잡하고 현실적인 질문 설계:

**질문 기준:**
- 독립적 (질문 간 종속성 없음)
- 읽기 전용 (부작용 없음)
- 검증 가능 (결정적 답변)
- 안정적 (일관된 API 응답)

## 모범 사례

### 도구 설계

**좋은 도구:**
```typescript
// 구체적이고 집중된 기능
server.tool("get_user_profile", userIdSchema, async ({ userId }) => {
  return await client.getUser(userId);
});
```

**나쁜 도구:**
```typescript
// 너무 광범위하고 목적이 불명확
server.tool("do_everything", anySchema, async (params) => {
  // 너무 많은 것을 하려고 함
});
```

### 에러 처리

```typescript
// 유용한 에러 반환
try {
  const result = await apiCall();
  return { success: true, data: result };
} catch (error) {
  return {
    success: false,
    error: error.message,
    suggestion: "API 키를 확인하거나 나중에 다시 시도하세요"
  };
}
```

## 주요 리소스

- MCP 스펙: https://modelcontextprotocol.io
- TypeScript SDK: @modelcontextprotocol/sdk
- Python SDK: mcp (PyPI)
- MCP Inspector: @modelcontextprotocol/inspector
