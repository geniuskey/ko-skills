---
name: 디자인 원칙
description: Resume Matcher를 위한 스위스 인터내셔널 스타일. 새로운 UI 컴포넌트 디자인이나 기존 컴포넌트 스타일 수정 시 사용하세요.
author: srbhr
repo_url: https://github.com/srbhr/Resume-Matcher
---

# 스위스 인터내셔널 스타일 디자인

> **사용 시점:** 새 컴포넌트 생성, 스타일 수정, 새 페이지 구축 시
> **제외 시점:** 백엔드 작업, API 변경, 로직만 변경하는 경우

## 핵심 규칙 (항상 적용)

### 색상
| 이름 | Hex | 용도 |
|------|-----|------|
| Canvas | `#F0F0E8` | 배경 |
| Ink | `#000000` | 텍스트, 테두리 |
| Hyper Blue | `#1D4ED8` | 주요 액션 |
| Signal Green | `#15803D` | 성공 |
| Alert Red | `#DC2626` | 위험 |

### 타이포그래피
```
font-serif  → 헤더
font-mono   → 라벨, 메타데이터 (대문자, tracking-wider)
font-sans   → 본문
```

### 컴포넌트 패턴
```tsx
// 버튼: 각진 모서리, 하드 그림자, 누름 효과
<button className="rounded-none border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-none">

// 카드: 하드 그림자, 둥근 모서리 없음
<div className="bg-white border-2 border-black shadow-[4px_4px_0px_0px_#000000]">

// 라벨: 모노, 대문자
<label className="font-mono text-sm uppercase tracking-wider">
```

### 상태 표시기
```tsx
<div className="w-3 h-3 bg-green-700" />  // 준비됨
<div className="w-3 h-3 bg-amber-500" />  // 경고
<div className="w-3 h-3 bg-red-600" />    // 오류
<div className="w-3 h-3 bg-blue-700" />   // 활성
```

## 안티패턴 (절대 금지)

- `rounded-*` - 항상 `rounded-none` 사용
- 그라데이션이나 블러 그림자
- 팔레트 외 커스텀 색상
- 파스텔이나 부드러운 색상
- 기능 없는 장식용 아이콘

## 빠른 체크리스트

- [ ] 모든 컴포넌트에 `rounded-none` 사용
- [ ] 하드 그림자 (`shadow-[Xpx_Xpx_0px_0px_#000000]`)
- [ ] 올바른 타이포그래피 (serif 헤더, mono 라벨, sans 본문)
- [ ] 팔레트 색상만 사용
- [ ] 그라데이션이나 블러 효과 없음
