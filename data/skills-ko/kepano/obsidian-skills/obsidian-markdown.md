---
name: Obsidian 마크다운
description: "위키링크, 임베드, 콜아웃, 속성 및 Obsidian 전용 문법으로 Obsidian 마크다운 작성 및 편집."
tags:
  - Obsidian
  - Markdown
  - 노트테이킹
---

# Obsidian 마크다운

모든 Obsidian 전용 문법 확장을 포함한 유효한 Obsidian 마크다운을 작성하고 편집합니다.

## 사용되는 마크다운 종류

- CommonMark
- GitHub Flavored Markdown
- 수학을 위한 LaTeX
- Obsidian 전용 확장

## 기본 서식

### 제목

```md
# 제목 1
## 제목 2
### 제목 3
```

### 텍스트 서식

| 스타일 | 문법 | 예시 |
|--------|------|------|
| 굵게 | `**텍스트**` | **굵게** |
| 기울임 | `*텍스트*` | *기울임* |
| 취소선 | `~~텍스트~~` | ~~취소선~~ |
| 하이라이트 | `==텍스트==` | ==하이라이트== |
| 인라인 코드 | `` `코드` `` | `코드` |

## Obsidian 전용 문법

### 위키링크

```md
[[노트 이름]]
[[노트 이름|표시 텍스트]]
[[노트 이름#제목]]
[[노트 이름#^블록-id]]
```

### 임베드

```md
![[노트 이름]]
![[이미지.png]]
![[이미지.png|300]]
![[오디오.mp3]]
![[비디오.mp4]]
```

### 콜아웃

```md
> [!note]
> 노트 콜아웃입니다.

> [!warning]
> 경고입니다.

> [!tip]
> 팁입니다.

> [!info]- 기본 접힘
> 이 콜아웃은 접혀 있습니다.
```

사용 가능한 유형: note, abstract, info, tip, success, question, warning, failure, danger, bug, example, quote

### 속성 (YAML 프론트매터)

```md
---
title: 내 노트
tags:
  - 태그1
  - 태그2
date: 2024-01-15
aliases:
  - 별칭 1
cssclasses:
  - custom-class
---
```

### 태그

```md
#태그
#중첩/태그
```

### 블록 참조

```md
이것은 단락입니다. ^블록-id

[[노트#^블록-id]]
```

### 수학 (LaTeX)

```md
인라인: $E = mc^2$

블록:
$$
\sum_{i=1}^{n} x_i = x_1 + x_2 + ... + x_n
$$
```

### Mermaid 다이어그램

```md
​```mermaid
graph TD
    A --> B
    B --> C
​```
```

## 링크

### 외부 링크

```md
[링크 텍스트](https://example.com)
<https://example.com>
```

### 내부 링크 (위키링크 권장)

```md
[[노트]]           # 위키링크
[노트](노트.md)    # 마크다운 링크
```
