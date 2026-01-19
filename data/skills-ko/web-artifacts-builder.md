---
name: web-artifacts-builder
description: 현대 프론트엔드 웹 기술(React, Tailwind CSS, shadcn/ui)을 사용하여 정교한 다중 컴포넌트 claude.ai HTML 아티팩트를 만들기 위한 도구 모음입니다. 상태 관리, 라우팅 또는 shadcn/ui 컴포넌트가 필요한 복잡한 아티팩트에 사용합니다 - 간단한 단일 파일 HTML/JSX 아티팩트에는 사용하지 마세요.
license: 전체 약관은 LICENSE.txt 참조
---

# 웹 아티팩트 빌더

강력한 프론트엔드 claude.ai 아티팩트를 빌드하려면 다음 단계를 따르세요:
1. `scripts/init-artifact.sh`를 사용하여 프론트엔드 저장소 초기화
2. 생성된 코드를 편집하여 아티팩트 개발
3. `scripts/bundle-artifact.sh`를 사용하여 모든 코드를 단일 HTML 파일로 번들
4. 사용자에게 아티팩트 표시
5. (선택) 아티팩트 테스트

**스택**: React 18 + TypeScript + Vite + Parcel (번들링) + Tailwind CSS + shadcn/ui

## 디자인 및 스타일 가이드라인

매우 중요: 종종 "AI 슬롭"이라고 불리는 것을 피하려면 과도한 중앙 정렬 레이아웃, 보라색 그라디언트, 균일한 둥근 모서리, Inter 폰트 사용을 피하세요.

## 빠른 시작

### 1단계: 프로젝트 초기화

새 React 프로젝트를 만들기 위해 초기화 스크립트 실행:
```bash
bash scripts/init-artifact.sh <project-name>
cd <project-name>
```

다음이 완전히 구성된 프로젝트가 생성됩니다:
- ✅ React + TypeScript (Vite를 통해)
- ✅ shadcn/ui 테마 시스템이 있는 Tailwind CSS 3.4.1
- ✅ 경로 별칭(`@/`) 구성됨
- ✅ 40개 이상의 shadcn/ui 컴포넌트 사전 설치
- ✅ 모든 Radix UI 종속성 포함
- ✅ 번들링용 Parcel 구성됨 (.parcelrc를 통해)
- ✅ Node 18+ 호환성 (자동 감지 및 Vite 버전 고정)

### 2단계: 아티팩트 개발

아티팩트를 빌드하려면 생성된 파일을 편집하세요. 안내는 아래 **일반적인 개발 작업** 참조.

### 3단계: 단일 HTML 파일로 번들

React 앱을 단일 HTML 아티팩트로 번들하려면:
```bash
bash scripts/bundle-artifact.sh
```

모든 JavaScript, CSS, 종속성이 인라인된 자체 포함 아티팩트인 `bundle.html`이 생성됩니다. 이 파일은 Claude 대화에서 아티팩트로 직접 공유할 수 있습니다.

**요구사항**: 프로젝트에는 루트 디렉토리에 `index.html`이 있어야 합니다.

**스크립트 기능**:
- 번들링 종속성 설치 (parcel, @parcel/config-default, parcel-resolver-tspaths, html-inline)
- 경로 별칭 지원이 있는 `.parcelrc` 설정 생성
- Parcel로 빌드 (소스 맵 없음)
- html-inline을 사용하여 모든 자산을 단일 HTML로 인라인

### 4단계: 사용자와 아티팩트 공유

마지막으로, 번들된 HTML 파일을 대화에서 사용자와 공유하여 아티팩트로 볼 수 있게 하세요.

### 5단계: 아티팩트 테스트/시각화 (선택)

참고: 이것은 완전히 선택적인 단계입니다. 필요하거나 요청된 경우에만 수행하세요.

아티팩트를 테스트/시각화하려면 사용 가능한 도구(다른 스킬이나 Playwright 또는 Puppeteer 같은 내장 도구 포함)를 사용하세요. 일반적으로, 요청과 완성된 아티팩트를 볼 수 있는 시간 사이에 지연을 추가하므로 아티팩트를 미리 테스트하는 것을 피하세요. 요청이 있거나 문제가 발생하면 아티팩트를 제시한 후 나중에 테스트하세요.

## 참조

- **shadcn/ui 컴포넌트**: https://ui.shadcn.com/docs/components
