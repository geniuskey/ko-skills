-- Add remaining 11 skills from anthropics/skills repository
-- Run with: wrangler d1 execute ko-skills-db --remote --file=db/seed/add_remaining_skills.sql

-- 1. xlsx - 스프레드시트 처리
INSERT OR REPLACE INTO skills (id, title, title_ko, description, description_ko, content_ko, source_url, repo_url, author, license, stars, quality_score, is_korean, created_at, updated_at)
VALUES (
  'xlsx',
  'xlsx',
  'XLSX - 스프레드시트 처리 스킬',
  'Comprehensive spreadsheet creation, editing, and analysis with support for formulas, formatting, data analysis, and visualization.',
  '엑셀 스프레드시트 생성, 편집, 분석을 위한 종합 도구입니다. 수식, 서식, 데이터 분석, 시각화를 지원합니다.',
  '# XLSX - 스프레드시트 처리 스킬

## 개요
Excel 파일(.xlsx, .xlsm, .csv, .tsv)을 다루기 위한 종합 도구입니다.

## 주요 기능

### 1. 스프레드시트 생성
- 수식과 전문적인 서식을 적용한 새 스프레드시트 생성
- 하드코딩된 값 대신 Excel 수식 사용 권장

### 2. 데이터 분석
- pandas를 활용한 데이터 읽기 및 분석
- 인사이트 도출을 위한 데이터 처리

### 3. 파일 수정
- 기존 파일의 수식과 구조를 보존하며 수정
- 셀 참조 관계 유지

### 4. 서식 표준
**재무 모델 색상 코딩:**
- 파란색: 사용자가 수정할 수 있는 입력값
- 검정색: 수식 및 계산
- 녹색: 워크시트 내부 링크
- 빨간색: 외부 파일 링크
- 노란색 배경: 주의가 필요한 주요 가정

**숫자 서식:**
- 통화: $#,##0 형식
- 연도: 텍스트 문자열 ("2024")
- 백분율: 0.0% 형식
- 0값: "-"로 표시
- 음수: 괄호 사용 (123)

### 5. 수식 검증
- recalc.py 스크립트로 수식 재계산
- 모든 시트에서 수식 오류 0 보장',
  'https://github.com/anthropics/skills/tree/main/skills/xlsx',
  'https://github.com/anthropics/skills',
  'Anthropic',
  'Proprietary',
  45253,
  85.0,
  1,
  datetime('now'),
  datetime('now')
);

-- 2. pptx - 프레젠테이션 처리
INSERT OR REPLACE INTO skills (id, title, title_ko, description, description_ko, content_ko, source_url, repo_url, author, license, stars, quality_score, is_korean, created_at, updated_at)
VALUES (
  'pptx',
  'pptx',
  'PPTX - 프레젠테이션 처리 스킬',
  'Presentation creation, editing, and analysis for working with PowerPoint files.',
  'PowerPoint 프레젠테이션 생성, 편집, 분석을 위한 도구입니다.',
  '# PPTX - 프레젠테이션 처리 스킬

## 개요
PowerPoint 파일(.pptx)을 다루기 위한 종합 도구입니다.

## 주요 워크플로우

### 1. 콘텐츠 분석
- 마크다운 변환을 통한 프레젠테이션 텍스트 추출
- 발표자 노트, 주석, 디자인 요소 접근을 위한 XML 직접 접근

### 2. 프레젠테이션 생성
- HTML-to-PowerPoint 파이프라인으로 새 프레젠테이션 생성
- 디자인 기반 색상 팔레트 및 타이포그래피 가이드
- 기존 템플릿을 활용한 슬라이드 복제 및 커스터마이징

### 3. 프레젠테이션 편집
- Office Open XML 조작을 통한 기존 프레젠테이션 수정
- 텍스트 교체, 레이아웃 조정
- 서식 무결성 보장을 위한 검증

## 제공 유틸리티
- `unpack.py` / `pack.py`: OOXML 파일 관리
- `rearrange.py`: 슬라이드 복제 및 재정렬
- `inventory.py` / `replace.py`: 텍스트 추출 및 교체
- `thumbnail.py`: 그리드 시각화 생성
- `html2pptx.js`: HTML-to-PowerPoint 변환

## 시각적 검사
- 썸네일 그리드 생성
- 슬라이드를 이미지로 변환하여 검토',
  'https://github.com/anthropics/skills/tree/main/skills/pptx',
  'https://github.com/anthropics/skills',
  'Anthropic',
  'Proprietary',
  45253,
  85.0,
  1,
  datetime('now'),
  datetime('now')
);

-- 3. skill-creator - 스킬 생성 가이드
INSERT OR REPLACE INTO skills (id, title, title_ko, description, description_ko, content_ko, source_url, repo_url, author, license, stars, quality_score, is_korean, created_at, updated_at)
VALUES (
  'skill-creator',
  'skill-creator',
  '스킬 크리에이터 - 스킬 생성 가이드',
  'Guide for creating effective skills that extend Claude capabilities with specialized knowledge, workflows, or tool integrations.',
  'Claude의 기능을 확장하는 효과적인 스킬을 만들기 위한 가이드입니다.',
  '# 스킬 크리에이터 - 스킬 생성 가이드

## 개요
Claude의 능력을 확장하는 모듈식 패키지(스킬)를 만들기 위한 종합 가이드입니다.

## 스킬이 제공하는 것
1. **전문화된 워크플로우** - 특정 도메인에 맞춤화된 다단계 절차
2. **도구 통합** - API 및 파일 형식 작업을 위한 지침
3. **도메인 전문성** - 회사별 지식, 스키마, 비즈니스 로직

## 핵심 설계 원칙
- **컨텍스트 효율성**: "컨텍스트 윈도우는 공공재"
- Claude가 이미 알고 있는 정보는 포함하지 않음
- 각 추가 내용의 필요성을 검토

## 점진적 공개
1. 메타데이터 먼저 로드 (~100 단어)
2. 트리거 시 전체 지침 (<5k 단어)
3. 필요시 번들 리소스 사용

## 스킬 구조
```
skill-name/
├── SKILL.md          # 필수: YAML 프론트매터 + 지침
├── scripts/          # 선택: 실행 가능한 코드
├── references/       # 선택: 컨텍스트에 따라 로드되는 문서
└── assets/           # 선택: 템플릿 및 출력 파일
```

## 생성 프로세스
1. 구체적인 예제를 통한 이해
2. 재사용 가능한 콘텐츠 계획
3. init_skill.py로 초기화
4. 리소스 및 문서 편집
5. package_skill.py로 패키징
6. 사용 기반 반복 개선',
  'https://github.com/anthropics/skills/tree/main/skills/skill-creator',
  'https://github.com/anthropics/skills',
  'Anthropic',
  'Proprietary',
  45253,
  90.0,
  1,
  datetime('now'),
  datetime('now')
);

-- 4. algorithmic-art - 알고리즘 아트
INSERT OR REPLACE INTO skills (id, title, title_ko, description, description_ko, content_ko, source_url, repo_url, author, license, stars, quality_score, is_korean, created_at, updated_at)
VALUES (
  'algorithmic-art',
  'algorithmic-art',
  '알고리즘 아트 - 생성형 아트 스킬',
  'Creating algorithmic art using p5.js with seeded randomness and interactive parameter exploration.',
  'p5.js를 사용하여 시드 기반 무작위성과 인터랙티브 파라미터 탐색이 가능한 알고리즘 아트를 생성합니다.',
  '# 알고리즘 아트 - 생성형 아트 스킬

## 개요
p5.js를 활용한 생성형 컴퓨터 아트 제작 스킬입니다.

## 2단계 제작 프로세스

### 1단계: 철학적 기반
4-6 문단의 **컴퓨터 미학 선언문** 작성:
- 알고리즘 프로세스를 통한 표현 방법
- 창발적 행동, 노이즈 함수 활용
- 파티클 다이내믹스, 파라메트릭 변형

### 2단계: 코드 구현
선언문을 자체 포함 인터랙티브 HTML 아티팩트로 변환:
- **p5.js 생성 알고리즘**: 재현성을 위한 시드 기반 무작위성
- **실시간 파라미터 컨트롤**: 슬라이더, 컬러 피커, 숫자 입력
- **시드 탐색**: 이전/다음/무작위/점프 기능
- **인터랙티브 탐험**: 다양한 변형 발견

## 핵심 철학
> 아름다움은 정적인 출력이 아닌 *프로세스*에서 나온다

각 시드는 알고리즘 시스템의 다른 면을 드러냅니다:
- 통제된 혼돈
- 수학적 관계
- 컴퓨터적 우아함

## 제작 원칙
- 기존 아티스트 작품 복사 금지
- "세심하게 공들인" 느낌의 독창적 알고리즘 생성
- 컴퓨터 미학에 대한 깊은 전문성 표현',
  'https://github.com/anthropics/skills/tree/main/skills/algorithmic-art',
  'https://github.com/anthropics/skills',
  'Anthropic',
  'Proprietary',
  45253,
  88.0,
  1,
  datetime('now'),
  datetime('now')
);

-- 5. brand-guidelines - 브랜드 가이드라인
INSERT OR REPLACE INTO skills (id, title, title_ko, description, description_ko, content_ko, source_url, repo_url, author, license, stars, quality_score, is_korean, created_at, updated_at)
VALUES (
  'brand-guidelines',
  'brand-guidelines',
  '브랜드 가이드라인 - Anthropic 스타일 적용',
  'Applies Anthropic official brand colors and typography to artifacts.',
  'Anthropic의 공식 브랜드 색상과 타이포그래피를 아티팩트에 적용합니다.',
  '# 브랜드 가이드라인 - Anthropic 스타일 적용

## 개요
Anthropic의 공식 브랜드 색상과 타이포그래피를 다양한 아티팩트에 적용하는 스킬입니다.

## 색상 시스템
8가지 공식 브랜드 색상:
- **Dark**: #141413
- **Light**: #faf9f5
- **Orange** (악센트)
- **Blue** (악센트)
- **Green** (악센트)
- 기타 보조 색상들

## 타이포그래피
- **제목**: Poppins 폰트
- **본문**: Lora 폰트
- **폴백**: Arial (제목) / Georgia (본문)

## 스마트 적용
- 텍스트 크기 계층에 따른 자동 폰트 적용
- 도형에 적절한 악센트 색상 선택
- 커스텀 폰트 없이도 작동

## 지원 아티팩트
- 프레젠테이션
- 문서
- 랜딩 페이지
- 리포트
- 기타 시각적 콘텐츠

## 장점
- 조직 전체에서 일관된 브랜드 아이덴티티 유지
- 다양한 시스템에서 가독성 보장
- 전문적인 기업 이미지 구현',
  'https://github.com/anthropics/skills/tree/main/skills/brand-guidelines',
  'https://github.com/anthropics/skills',
  'Anthropic',
  'Proprietary',
  45253,
  82.0,
  1,
  datetime('now'),
  datetime('now')
);

-- 6. canvas-design - 캔버스 디자인
INSERT OR REPLACE INTO skills (id, title, title_ko, description, description_ko, content_ko, source_url, repo_url, author, license, stars, quality_score, is_korean, created_at, updated_at)
VALUES (
  'canvas-design',
  'canvas-design',
  '캔버스 디자인 - 시각 디자인 스킬',
  'A visual design capability for creating gallery-quality art in PNG and PDF formats.',
  '갤러리급 아트를 PNG와 PDF 형식으로 생성하는 시각 디자인 스킬입니다.',
  '# 캔버스 디자인 - 시각 디자인 스킬

## 개요
세련된 디자인 철학 원칙을 활용하여 갤러리급 아트를 생성하는 시각 디자인 스킬입니다.

## 핵심 프로세스

### 1. 디자인 철학 개발
4-6 문단의 미학적 선언문 작성:
- 형태와 공간
- 색상과 구성
- 재료적 표현

### 2. 캔버스 표현
철학을 미술관급 시각 구성으로 변환:
- 단일 또는 다중 페이지 구성
- 텍스트보다 디자인 중심의 시각적 커뮤니케이션
- 최소한의 타이포그래피 (시각 요소로 통합)

## 제작 철학
> "전문가 수준의 세심한 공예처럼 보이는 꼼꼼한 장인정신"

### 품질 기준
- 구성, 간격, 색상 선택, 디테일 전반에 걸친 의도적 정제
- "미술관에 전시될 작품" 같은 느낌
- 저작권 문제를 피한 독창적 창작

## 지원 아티팩트
- 포스터
- 예술적 디자인
- 추상 구성
- 비주얼 아이덴티티

## 영감 원천
- 브루탈리즘
- 스위스 형식주의
- 현대 미니멀리즘',
  'https://github.com/anthropics/skills/tree/main/skills/canvas-design',
  'https://github.com/anthropics/skills',
  'Anthropic',
  'Proprietary',
  45253,
  87.0,
  1,
  datetime('now'),
  datetime('now')
);

-- 7. doc-coauthoring - 문서 공동 작성
INSERT OR REPLACE INTO skills (id, title, title_ko, description, description_ko, content_ko, source_url, repo_url, author, license, stars, quality_score, is_korean, created_at, updated_at)
VALUES (
  'doc-coauthoring',
  'doc-coauthoring',
  '문서 공동 작성 - 협업 문서 워크플로우',
  'Guide users through a structured workflow for co-authoring documentation.',
  '문서 공동 작성을 위한 구조화된 워크플로우 가이드입니다.',
  '# 문서 공동 작성 - 협업 문서 워크플로우

## 개요
문서, 제안서, 기술 사양서, 의사결정 문서 등 구조화된 콘텐츠를 공동 작성하기 위한 워크플로우 가이드입니다.

## 3단계 워크플로우

### 1단계: 컨텍스트 수집
- **메타 질문**: 배경 정보 수집
- **정보 덤핑**: 사용자의 지식 공유
- **명확화 후속 질문**: 지식 격차 해소

### 2단계: 정제 및 구조화
섹션별 문서 작성:
1. 명확화 질문
2. 옵션 브레인스토밍
3. 사용자 큐레이션
4. 타겟팅된 편집으로 반복 정제

### 3단계: 독자 테스트
문서가 새로운 독자에게 작동하는지 검증:
- 새 Claude 인스턴스로 테스트 (또는 수동 테스트)
- 사각지대, 모호함, 가정 식별
- 다른 사람이 읽기 전에 수정

## 적응성
- 사용 가능한 도구에 맞게 조정 (아티팩트 또는 파일)
- 필요에 따라 프로세스 조정 가능

## 핵심 원칙
> 급하게 완성하기보다 여러 번의 정제 과정을 통해 품질 확보',
  'https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring',
  'https://github.com/anthropics/skills',
  'Anthropic',
  'Proprietary',
  45253,
  86.0,
  1,
  datetime('now'),
  datetime('now')
);

-- 8. internal-comms - 사내 커뮤니케이션
INSERT OR REPLACE INTO skills (id, title, title_ko, description, description_ko, content_ko, source_url, repo_url, author, license, stars, quality_score, is_korean, created_at, updated_at)
VALUES (
  'internal-comms',
  'internal-comms',
  '사내 커뮤니케이션 - 내부 문서 작성',
  'A set of resources to help write various internal communications using company formats.',
  '회사 형식에 맞는 다양한 사내 커뮤니케이션 작성을 돕는 리소스 세트입니다.',
  '# 사내 커뮤니케이션 - 내부 문서 작성

## 개요
회사에서 사용하는 형식에 맞춰 다양한 사내 커뮤니케이션을 작성하는 데 도움을 주는 스킬입니다.

## 지원 문서 유형
- **3P 업데이트**: 진행상황/계획/문제점 보고
- **회사 뉴스레터**: 전사 공지 및 소식
- **FAQ 응답**: 자주 묻는 질문에 대한 답변
- **상태 보고서**: 프로젝트/업무 현황 보고
- **리더십 업데이트**: 경영진 커뮤니케이션
- **프로젝트 업데이트**: 프로젝트 진행 상황 공유
- **인시던트 리포트**: 사건/장애 보고

## 사용 방법
1. 작성하려는 커뮤니케이션 유형 선택
2. 해당하는 템플릿 파일 로드
3. 회사 서식에 맞게 작성

## 유연한 프레임워크
표준 카테고리에 맞지 않는 커뮤니케이션의 경우:
- 일반 가이드라인 파일 활용
- 적절한 구조로 콘텐츠 구성

## 장점
- 조직 전체에서 일관된 목소리와 형식 유지
- 다양한 내부 메시지 유형에 걸친 일관성
- 효율적인 문서 작성 프로세스',
  'https://github.com/anthropics/skills/tree/main/skills/internal-comms',
  'https://github.com/anthropics/skills',
  'Anthropic',
  'Proprietary',
  45253,
  83.0,
  1,
  datetime('now'),
  datetime('now')
);

-- 9. slack-gif-creator - Slack GIF 생성
INSERT OR REPLACE INTO skills (id, title, title_ko, description, description_ko, content_ko, source_url, repo_url, author, license, stars, quality_score, is_korean, created_at, updated_at)
VALUES (
  'slack-gif-creator',
  'slack-gif-creator',
  'Slack GIF 크리에이터 - 애니메이션 GIF 생성',
  'Knowledge and utilities for creating animated GIFs optimized for Slack.',
  'Slack에 최적화된 애니메이션 GIF를 생성하기 위한 지식과 유틸리티입니다.',
  '# Slack GIF 크리에이터 - 애니메이션 GIF 생성

## 개요
Slack에 최적화된 애니메이션 GIF를 제작하기 위한 도구 모음입니다.

## 크기 요구사항
- **이모지용**: 128x128 픽셀
- **메시지용**: 480x480 픽셀

## 주요 기능

### GIFBuilder
PIL 프리미티브를 사용한 프로그래밍 방식 애니메이션 구성:
- 도형, 선, 폴리곤
- 그라데이션, 텍스트

### 애니메이션 패턴
- Shake (흔들기)
- Pulse (맥박)
- Bounce (튀기)
- Spin (회전)
- Fade (페이드)
- Slide (슬라이드)
- Zoom (줌)
- Particle (파티클)

### 이징 함수
부드러운 모션을 위한 곡선:
- ease_in, ease_out
- bounce_out
- elastic_out
- 기타 다양한 이징

### 최적화 전략
- 프레임 수 감소
- 컬러 팔레트 제한
- 중복 제거
- Slack 기술 요구사항 검증

## 제작 철학
> 경직된 템플릿 대신 커스텀 애니메이션 로직 작성
> PIL의 그래픽 기능을 최대한 활용한 창의적 자유도',
  'https://github.com/anthropics/skills/tree/main/skills/slack-gif-creator',
  'https://github.com/anthropics/skills',
  'Anthropic',
  'Proprietary',
  45253,
  84.0,
  1,
  datetime('now'),
  datetime('now')
);

-- 10. theme-factory - 테마 팩토리
INSERT OR REPLACE INTO skills (id, title, title_ko, description, description_ko, content_ko, source_url, repo_url, author, license, stars, quality_score, is_korean, created_at, updated_at)
VALUES (
  'theme-factory',
  'theme-factory',
  '테마 팩토리 - 아티팩트 스타일링 도구',
  'Toolkit for styling artifacts with a theme for slides, docs, reports, landing pages, etc.',
  '슬라이드, 문서, 리포트, 랜딩 페이지 등에 테마를 적용하는 스타일링 도구입니다.',
  '# 테마 팩토리 - 아티팩트 스타일링 도구

## 개요
다양한 아티팩트에 전문적인 스타일링을 적용하는 테마 도구입니다.

## 지원 아티팩트
- 슬라이드/프레젠테이션
- 문서
- 리포트
- HTML 랜딩 페이지
- 기타 시각적 콘텐츠

## 주요 기능

### 10가지 프리셋 테마
각 테마는 큐레이션된 색상 팔레트와 보완적인 폰트 조합 제공:
- 다양한 컨텍스트에 맞는 디자인
- 시각적 일관성과 가독성 최적화

### 테마 예시
- **Ocean Depths**: 해양 미학
- **Midnight Galaxy**: 우주적 톤
- 기타 다양한 테마들

### 기능
1. **테마 쇼케이스 보기**: 모든 테마를 시각적으로 표시
2. **일관된 적용**: 선택한 테마의 색상과 폰트를 전체에 적용
3. **커스텀 테마 생성**: 기존 옵션이 맞지 않을 때 맞춤 테마 제작

## 사용 방법
1. 테마 쇼케이스에서 적합한 테마 선택
2. 아티팩트에 테마 적용
3. 필요시 커스텀 테마 생성',
  'https://github.com/anthropics/skills/tree/main/skills/theme-factory',
  'https://github.com/anthropics/skills',
  'Anthropic',
  'Proprietary',
  45253,
  83.0,
  1,
  datetime('now'),
  datetime('now')
);

-- 11. web-artifacts-builder - 웹 아티팩트 빌더
INSERT OR REPLACE INTO skills (id, title, title_ko, description, description_ko, content_ko, source_url, repo_url, author, license, stars, quality_score, is_korean, created_at, updated_at)
VALUES (
  'web-artifacts-builder',
  'web-artifacts-builder',
  '웹 아티팩트 빌더 - 웹 컴포넌트 구축 도구',
  'Suite of tools for creating elaborate, multi-component claude.ai HTML artifacts using modern frontend web technologies.',
  '최신 프론트엔드 웹 기술을 사용하여 정교한 다중 컴포넌트 HTML 아티팩트를 만드는 도구 모음입니다.',
  '# 웹 아티팩트 빌더 - 웹 컴포넌트 구축 도구

## 개요
최신 프론트엔드 기술을 활용하여 정교한 웹 아티팩트를 구축하는 도구 모음입니다.

## 기술 스택
- **React 18**: 최신 React 버전
- **TypeScript**: 타입 안전성
- **Vite**: 빠른 개발 서버
- **Tailwind CSS 3.4.1**: 유틸리티 퍼스트 스타일링
- **Parcel**: 프로덕션 번들러

## 주요 기능

### 프로젝트 초기화
사전 구성된 React + TypeScript + Vite 프로젝트 설정

### 컴포넌트 라이브러리
- 40+ shadcn/ui 컴포넌트 접근
- Radix UI 의존성 포함

### 단일 파일 번들링
모든 JavaScript, CSS, 에셋을 독립 실행 HTML로 통합

### 경로 별칭
`@/` 구성으로 깔끔한 임포트

## 워크플로우
1. 프로젝트 초기화
2. 컴포넌트 개발
3. HTML로 번들링
4. 공유 가능한 아티팩트로 배포

## 디자인 안티패턴 (피해야 할 것)
- 과도한 중앙 정렬
- 보라색 그라데이션 남용
- 균일한 모서리
- 일반적인 AI 미학

## 결과물
독립 실행형 HTML 파일로 어디서나 공유 가능',
  'https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder',
  'https://github.com/anthropics/skills',
  'Anthropic',
  'Proprietary',
  45253,
  88.0,
  1,
  datetime('now'),
  datetime('now')
);
