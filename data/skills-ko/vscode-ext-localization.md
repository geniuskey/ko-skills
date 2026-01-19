---
name: vscode-ext-localization
description: "VS Code 확장 개발 가이드라인, 라이브러리 및 모범 사례를 따르는 VS Code 확장의 적절한 지역화를 위한 가이드라인"
---

# VS Code 확장 지역화

이 스킬은 VS Code 확장의 모든 측면을 지역화하는 데 도움을 줍니다.

## 이 스킬을 사용할 때

다음이 필요할 때 이 스킬을 사용합니다:
- 새로운 또는 기존 기여된 구성(설정), 명령, 메뉴, 뷰 또는 연습 지역화
- 최종 사용자에게 표시되는 확장 소스 코드에 포함된 새로운 또는 기존 메시지 또는 기타 문자열 리소스 지역화

## 지침

VS Code 지역화는 지역화되는 리소스에 따라 세 가지 다른 접근 방식으로 구성됩니다. 새 지역화 가능한 리소스가 생성되거나 업데이트될 때 현재 사용 가능한 모든 언어에 대한 해당 지역화를 생성/업데이트해야 합니다.

### 1. 구성 (설정, 명령, 메뉴, 뷰, 연습)

`package.json`에 정의되며, 언어별 전용 `package.nls.LANGID.json` 파일을 통해 지역화됩니다.

예: 브라질 포르투갈어(`pt-br`) 지역화를 위한 `package.nls.pt-br.json`

### 2. 연습 콘텐츠

마크다운 파일에 정의되며, 언어별 전용 마크다운 파일을 통해 지역화됩니다.

예: 브라질 포르투갈어 지역화를 위한 `walkthrough/someStep.pt-br.md`

### 3. 소스 코드의 메시지 및 문자열

JavaScript 또는 TypeScript 파일에 위치하며, 전용 번들 파일을 통해 지역화됩니다.

예: 브라질 포르투갈어 지역화를 위한 `bundle.l10n.pt-br.json`

## 파일 구조

```
extension/
├── package.json
├── package.nls.json           # 기본(영어) 문자열
├── package.nls.pt-br.json     # 브라질 포르투갈어
├── package.nls.ja.json        # 일본어
├── l10n/
│   ├── bundle.l10n.json       # 기본 소스 문자열
│   ├── bundle.l10n.pt-br.json # 브라질 포르투갈어
│   └── bundle.l10n.ja.json    # 일본어
└── walkthrough/
    ├── step1.md               # 기본(영어)
    ├── step1.pt-br.md         # 브라질 포르투갈어
    └── step1.ja.md            # 일본어
```

## 모범 사례

- 지원되는 모든 언어에 대해 항상 번역 제공
- 확장 전체에서 번역 일관성 유지
- 쉬운 식별을 위해 의미 있는 키 사용
- 다른 언어 설정에서 지역화된 콘텐츠 테스트
