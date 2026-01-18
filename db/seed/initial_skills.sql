-- Initial 5 popular skills in Korean

-- 1. DOCX Skill
INSERT INTO skills (
  id, title, title_ko, description, description_ko,
  source_url, repo_url, author, stars,
  is_korean, quality_score, content_ko, created_at, updated_at
) VALUES (
  'docx',
  'DOCX - Word Document Skill',
  'DOCX - 워드 문서 처리 스킬',
  'Create, edit, and analyze Word documents with support for tracked changes, comments, formatting preservation, and text extraction',
  'Word 문서를 생성, 편집, 분석할 수 있는 스킬입니다. 변경 내용 추적, 주석, 서식 보존, 텍스트 추출을 지원합니다.',
  'https://github.com/anthropics/skills/tree/main/skills/docx',
  'https://github.com/anthropics/skills',
  'Anthropic',
  1000,
  1,
  95.0,
  '# DOCX 스킬 - Word 문서 처리 가이드

## 개요
이 스킬은 Claude Code를 통해 Word 문서(.docx)를 다루는 종합적인 기능을 제공합니다.

## 핵심 기능

### 1. 문서 읽기 및 분석
- **pandoc**을 사용하여 텍스트 추출
- XML 직접 접근으로 주석, 서식, 메타데이터 확인
- 변경 추적 내역 분석

### 2. 새 문서 생성
- **docx-js** 라이브러리(JavaScript/TypeScript)로 .docx 파일 생성
- Paragraph, TextRun, Document 컴포넌트 활용

### 3. 기존 문서 편집
- Python의 **python-docx** 라이브러리로 OOXML 조작
- 변경 추적 기능으로 수정 사항 표시

## 주요 워크플로우

### 텍스트 추출
```bash
pandoc document.docx -o output.md
```
구조와 변경 추적을 유지하면서 마크다운으로 변환합니다.

### XML 직접 접근
문서 압축을 풀어 `word/document.xml`, 주석, 미디어, 변경 추적 태그에 접근합니다.
- `<w:ins>`: 삽입된 텍스트
- `<w:del>`: 삭제된 텍스트

### 변경 추적 작업 (Redlining)
1. 마크다운으로 변경 계획 수립
2. 3-10개씩 배치로 변경 사항 구현
3. **실제 변경된 텍스트만** 표시
4. 변경되지 않은 부분은 원본 `<w:r>` 요소 재사용

## 시각적 분석
문서를 이미지로 변환하여 시각적 검토:
```
DOCX → PDF (LibreOffice) → JPEG (pdftoppm)
```

## 필수 의존성
- pandoc
- docx (npm 패키지)
- LibreOffice
- Poppler 유틸리티
- defusedxml (보안 XML 파싱)

## 사용 예시

### 문서 텍스트 추출
```bash
pandoc report.docx -t plain -o report.txt
```

### 새 문서 생성 (TypeScript)
```typescript
import { Document, Paragraph, TextRun } from "docx";

const doc = new Document({
  sections: [{
    children: [
      new Paragraph({
        children: [new TextRun("안녕하세요!")],
      }),
    ],
  }],
});
```

## 주의사항
- 변경 추적 시 실제로 변경된 텍스트만 표시하세요
- 스크립트 작성 전 현재 XML을 grep하여 텍스트 위치 확인
- 관련 수정 사항은 논리적 배치로 그룹화하여 디버깅 용이성 확보',
  datetime('now'),
  datetime('now')
);

-- 2. PDF Skill
INSERT INTO skills (
  id, title, title_ko, description, description_ko,
  source_url, repo_url, author, stars,
  is_korean, quality_score, content_ko, created_at, updated_at
) VALUES (
  'pdf',
  'PDF - Document Processing Skill',
  'PDF - 문서 처리 스킬',
  'Comprehensive PDF manipulation toolkit for extracting text and tables, creating new PDFs, merging/splitting documents, and handling forms',
  'PDF 조작을 위한 종합 툴킷입니다. 텍스트/표 추출, PDF 생성, 문서 병합/분할, 폼 처리를 지원합니다.',
  'https://github.com/anthropics/skills/tree/main/skills/pdf',
  'https://github.com/anthropics/skills',
  'Anthropic',
  950,
  1,
  94.0,
  '# PDF 스킬 - 문서 처리 가이드

## 개요
PDF 파일을 다루는 모든 작업을 위한 종합 가이드입니다.

## Python 라이브러리

### pypdf
PDF 기본 조작을 위한 라이브러리

```python
from pypdf import PdfReader, PdfWriter

# PDF 읽기
reader = PdfReader("document.pdf")
text = reader.pages[0].extract_text()

# PDF 병합
writer = PdfWriter()
writer.append("file1.pdf")
writer.append("file2.pdf")
writer.write("merged.pdf")

# PDF 분할
for i, page in enumerate(reader.pages):
    writer = PdfWriter()
    writer.add_page(page)
    writer.write(f"page_{i+1}.pdf")
```

### pdfplumber
레이아웃 보존 텍스트 추출 및 표 추출

```python
import pdfplumber

with pdfplumber.open("document.pdf") as pdf:
    page = pdf.pages[0]

    # 텍스트 추출
    text = page.extract_text()

    # 표 추출
    tables = page.extract_tables()
    for table in tables:
        for row in table:
            print(row)
```

### reportlab
PDF 생성

```python
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

c = canvas.Canvas("output.pdf", pagesize=A4)
c.drawString(100, 750, "안녕하세요!")
c.save()
```

## 명령줄 도구

### pdftotext (poppler-utils)
```bash
pdftotext document.pdf output.txt
pdftotext -layout document.pdf output.txt  # 레이아웃 보존
```

### qpdf
```bash
# 병합
qpdf --empty --pages file1.pdf file2.pdf -- merged.pdf

# 분할
qpdf document.pdf --pages . 1-5 -- first_five.pdf

# 회전
qpdf document.pdf --rotate=90:1-3 rotated.pdf
```

## 주요 작업

### OCR 처리 (스캔 문서)
```python
import pytesseract
from pdf2image import convert_from_path

images = convert_from_path("scanned.pdf")
for img in images:
    text = pytesseract.image_to_string(img, lang="kor")
    print(text)
```

### 워터마크 추가
```python
from pypdf import PdfReader, PdfWriter

reader = PdfReader("original.pdf")
watermark = PdfReader("watermark.pdf")

writer = PdfWriter()
for page in reader.pages:
    page.merge_page(watermark.pages[0])
    writer.add_page(page)
writer.write("watermarked.pdf")
```

### 비밀번호 보호
```python
writer = PdfWriter()
writer.append("document.pdf")
writer.encrypt("password123")
writer.write("protected.pdf")
```

## PDF 폼 처리
폼 작성이 필요하면 forms.md 문서의 지침을 따르세요.

## 도구 선택 가이드

| 작업 | 추천 도구 |
|------|----------|
| 텍스트 추출 | pdfplumber, pdftotext |
| 표 추출 | pdfplumber |
| PDF 생성 | reportlab |
| 병합/분할 | qpdf, pypdf |
| OCR | pytesseract + pdf2image |
| 폼 작성 | pdftk, pypdf |',
  datetime('now'),
  datetime('now')
);

-- 3. MCP Builder Skill
INSERT INTO skills (
  id, title, title_ko, description, description_ko,
  source_url, repo_url, author, stars,
  is_korean, quality_score, content_ko, created_at, updated_at
) VALUES (
  'mcp-builder',
  'MCP Builder - Server Development Skill',
  'MCP 빌더 - 서버 개발 스킬',
  'Guide for creating high-quality MCP (Model Context Protocol) servers that enable LLMs to interact with external services',
  'LLM이 외부 서비스와 상호작용할 수 있게 해주는 고품질 MCP 서버 개발 가이드입니다.',
  'https://github.com/anthropics/skills/tree/main/skills/mcp-builder',
  'https://github.com/anthropics/skills',
  'Anthropic',
  900,
  1,
  93.0,
  '# MCP 빌더 스킬 - 서버 개발 가이드

## 개요
Model Context Protocol(MCP) 서버를 개발하여 LLM이 외부 서비스와 상호작용할 수 있게 합니다.

## 4단계 워크플로우

### 1단계: 심층 연구 및 계획
- MCP 설계 원칙 이해
- 프로토콜 문서 학습
- 프레임워크 선택
- API 분석

### 2단계: 구현
- 프로젝트 설정
- 인프라 구축
- 적절한 스키마로 도구 구현

### 3단계: 검토 및 테스트
- 코드 품질 검사
- MCP Inspector로 검증

### 4단계: 평가
- 10개의 복잡한 질문으로 테스트 시나리오 작성

## 기술 스택 권장사항

### 언어
- **TypeScript** (권장)
- Python (대안)

### 전송 방식
- 원격 서버: Stateless JSON + Streamable HTTP
- 로컬: stdio

## 설계 원칙

### API 커버리지와 워크플로우 도구의 균형
포괄적인 API 엔드포인트 커버리지와 특화된 워크플로우 도구 사이의 균형을 맞추세요.

### 명명 규칙
명확하고 일관된 이름 지정으로 에이전트가 적절한 도구를 빠르게 발견할 수 있게 합니다.

### 응답 형식
가능하면 텍스트와 구조화된 데이터를 모두 포함하세요.

## 도구 개발 표준

### 필수 요소
```typescript
// TypeScript - Zod 스키마
import { z } from "zod";

const inputSchema = z.object({
  query: z.string().describe("검색할 쿼리"),
  limit: z.number().optional().default(10),
});

const outputSchema = z.object({
  results: z.array(z.object({
    id: z.string(),
    title: z.string(),
  })),
});
```

```python
# Python - Pydantic
from pydantic import BaseModel

class SearchInput(BaseModel):
    query: str
    limit: int = 10

class SearchResult(BaseModel):
    id: str
    title: str
```

### 에러 처리
실행 가능한 안내가 포함된 적절한 에러 처리

### 도구 어노테이션
- `readOnlyHint`: 읽기 전용 작업
- `destructiveHint`: 파괴적 작업
- `idempotentHint`: 멱등성 작업
- `openWorldHint`: 외부 세계 영향

## 프로젝트 구조 예시

```
my-mcp-server/
├── src/
│   ├── index.ts        # 메인 엔트리
│   ├── tools/          # 도구 정의
│   │   ├── search.ts
│   │   └── create.ts
│   ├── schemas/        # 입출력 스키마
│   └── utils/          # 유틸리티
├── package.json
└── tsconfig.json
```

## 테스트

### MCP Inspector 사용
```bash
npx @anthropic/mcp-inspector
```

서버에 연결하여 모든 도구가 올바르게 작동하는지 확인합니다.

## 참고 문서
- MCP 프로토콜 명세
- TypeScript/Python SDK 문서
- 모범 사례 가이드라인',
  datetime('now'),
  datetime('now')
);

-- 4. Webapp Testing Skill
INSERT INTO skills (
  id, title, title_ko, description, description_ko,
  source_url, repo_url, author, stars,
  is_korean, quality_score, content_ko, created_at, updated_at
) VALUES (
  'webapp-testing',
  'Webapp Testing - Playwright Automation Skill',
  '웹앱 테스팅 - Playwright 자동화 스킬',
  'Testing toolkit for local web applications using Playwright with Python scripts',
  'Playwright와 Python 스크립트를 사용한 로컬 웹 애플리케이션 테스트 툴킷입니다.',
  'https://github.com/anthropics/skills/tree/main/skills/webapp-testing',
  'https://github.com/anthropics/skills',
  'Anthropic',
  850,
  1,
  92.0,
  '# 웹앱 테스팅 스킬 - Playwright 자동화 가이드

## 개요
Playwright를 사용하여 로컬 웹 애플리케이션을 테스트하는 툴킷입니다.

## 핵심 컴포넌트

### 헬퍼 스크립트
- `scripts/with_server.py`: 단일 또는 다중 서버 라이프사이클 관리

> **중요**: 소스 코드를 읽기 전에 항상 `--help`로 사용법을 먼저 확인하세요.

## 워크플로우 결정 트리

### 1. 정적 HTML
파일을 직접 읽어 셀렉터를 찾고, Playwright 스크립트 작성

### 2. 서버 없는 동적 앱
헬퍼 스크립트로 서버 시작 관리

### 3. 서버가 실행 중인 동적 앱
1. 정찰 (스크린샷/DOM 검사)
2. 셀렉터 식별
3. 액션 실행

## 핵심 모범 사례

### networkidle 대기 필수!
```python
# ❌ 잘못된 방법
page.goto("http://localhost:3000")
dom = page.content()  # JavaScript가 실행되기 전!

# ✅ 올바른 방법
page.goto("http://localhost:3000")
page.wait_for_load_state("networkidle")
dom = page.content()  # JavaScript 실행 완료 후
```

**동적 앱에서 `networkidle` 대기 전에 DOM을 검사하지 마세요!**

## 다중 서버 사용법

백엔드 + 프론트엔드 서버 동시 실행:

```bash
python scripts/with_server.py \
  --server "npm run backend" --port 3000 \
  --server "npm run frontend" --port 5173 \
  -- python automation_script.py
```

## Playwright 기본 예제

### 페이지 탐색 및 스크린샷
```python
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()

    page.goto("http://localhost:3000")
    page.wait_for_load_state("networkidle")

    page.screenshot(path="screenshot.png")
    browser.close()
```

### 요소 찾기 및 클릭
```python
# 텍스트로 찾기
page.get_by_text("로그인").click()

# 역할로 찾기
page.get_by_role("button", name="제출").click()

# CSS 셀렉터
page.locator(".submit-btn").click()

# 테스트 ID
page.get_by_test_id("login-button").click()
```

### 폼 입력
```python
page.get_by_label("이메일").fill("user@example.com")
page.get_by_label("비밀번호").fill("password123")
page.get_by_role("button", name="로그인").click()
```

### 대기 및 검증
```python
# 요소 나타날 때까지 대기
page.wait_for_selector(".success-message")

# 텍스트 확인
expect(page.get_by_text("환영합니다")).to_be_visible()

# URL 확인
expect(page).to_have_url("http://localhost:3000/dashboard")
```

## 디버깅 팁

### 콘솔 로그 캡처
```python
page.on("console", lambda msg: print(f"[Console] {msg.text}"))
```

### 느린 모션 모드
```python
browser = p.chromium.launch(slow_mo=500)  # 500ms 딜레이
```

### 헤드풀 모드 (브라우저 표시)
```python
browser = p.chromium.launch(headless=False)
```',
  datetime('now'),
  datetime('now')
);

-- 5. Frontend Design Skill
INSERT INTO skills (
  id, title, title_ko, description, description_ko,
  source_url, repo_url, author, stars,
  is_korean, quality_score, content_ko, created_at, updated_at
) VALUES (
  'frontend-design',
  'Frontend Design - UI Development Skill',
  '프론트엔드 디자인 - UI 개발 스킬',
  'Create distinctive, production-grade frontend interfaces with high design quality using React and Tailwind',
  'React와 Tailwind를 사용하여 독창적이고 프로덕션급 프론트엔드 인터페이스를 만드는 스킬입니다.',
  'https://github.com/anthropics/skills/tree/main/skills/frontend-design',
  'https://github.com/anthropics/skills',
  'Anthropic',
  920,
  1,
  94.5,
  '# 프론트엔드 디자인 스킬 - UI 개발 가이드

## 개요
일반적인 AI 생성 미학을 피하고, 독창적이며 프로덕션급 웹 인터페이스를 만드는 스킬입니다.

## 핵심 목표
"높은 디자인 품질로 독창적이고 프로덕션급 프론트엔드 인터페이스 생성"
- 컴포넌트, 페이지, 대시보드, 애플리케이션
- 전문적인 표준 유지

## 디자인 방법론

### 코딩 전 의도적인 미학 방향 설정
1. 목적, 대상, 기술적 제약 분석
2. 대담한 톤 방향 결정
   - 미니멀리스트
   - 맥시멀리스트
   - 레트로
   - 오가닉 등
3. 하나의 기억에 남는 차별화 요소 식별
4. 강도보다 **정밀함**으로 실행

## 구현 원칙

### 타이포그래피 & 색상

#### 폰트
```css
/* ❌ 피해야 할 폰트 */
font-family: Inter, Roboto, Arial, sans-serif;

/* ✅ 개성 있는 폰트 선택 */
font-family: "Playfair Display", serif;  /* 엘레건트 */
font-family: "Space Grotesk", sans-serif;  /* 모던 */
font-family: "IBM Plex Mono", monospace;  /* 테크 */
```

#### 색상 팔레트
```css
:root {
  /* 주요 색상 */
  --primary: #2563eb;
  --primary-dark: #1d4ed8;

  /* 강조 색상 */
  --accent: #f59e0b;

  /* 중립 색상 */
  --gray-50: #f9fafb;
  --gray-900: #111827;
}
```

### 모션 & 인터랙션

#### 페이지 로드 오케스트레이션
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.stagger-1 { animation: fadeInUp 0.6s ease-out 0.1s both; }
.stagger-2 { animation: fadeInUp 0.6s ease-out 0.2s both; }
.stagger-3 { animation: fadeInUp 0.6s ease-out 0.3s both; }
```

#### 호버 상태
```css
.card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}
```

### 공간 디자인

#### 비대칭과 그리드 깨기
```jsx
<div className="grid grid-cols-12 gap-4">
  <div className="col-span-7 -mt-8">  {/* 오프셋 */}
    <Card />
  </div>
  <div className="col-span-5 mt-16">  {/* 비대칭 */}
    <Card />
  </div>
</div>
```

#### 여백 활용
```jsx
<section className="py-32 px-8">  {/* 넉넉한 패딩 */}
  <h2 className="mb-16">제목</h2>
  <div className="space-y-8">
    {/* 콘텐츠 */}
  </div>
</section>
```

### 시각적 깊이

#### 그라디언트
```css
.hero-bg {
  background: linear-gradient(
    135deg,
    #667eea 0%,
    #764ba2 100%
  );
}
```

#### 레이어드 투명도
```jsx
<div className="relative">
  <div className="absolute inset-0 bg-blue-500/10 backdrop-blur-xl" />
  <div className="relative z-10">콘텐츠</div>
</div>
```

#### 텍스처와 패턴
```css
.textured-bg {
  background-image:
    radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(255, 119, 198, 0.2) 0%, transparent 50%);
}
```

## 피해야 할 것들

### 일반적인 AI 생성 미학
- ❌ 과도하게 사용되는 폰트 (Inter, Roboto, Arial)
- ❌ 예측 가능한 레이아웃
- ❌ 맥락 없는 쿠키커터 디자인
- ❌ 표면적인 장식만 있는 디자인

### 대신
- ✅ 개성 있는 폰트 선택
- ✅ 비대칭과 의외성
- ✅ 프로젝트 맥락에 맞는 디자인
- ✅ 일관된 비전의 정밀한 실행

## 핵심 메시지
**우수함은 일관된 비전을 의도적으로 실행하는 것에서 나옵니다. 표면적인 장식이 아닙니다.**',
  datetime('now'),
  datetime('now')
);
