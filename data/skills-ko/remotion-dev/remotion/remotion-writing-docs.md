---
name: Remotion 문서 작성
description: Remotion 문서 작성 및 편집 가이드. 문서 페이지 추가, MDX 파일 편집, 문서 콘텐츠 작성 시 사용하세요.
author: remotion-dev
repo_url: https://github.com/remotion-dev/remotion
---

# Remotion 문서 작성

문서는 `packages/docs/docs`에 `.mdx` 파일로 있습니다.

## 새 페이지 추가

1. `packages/docs/docs`에 새 `.mdx` 파일 생성
2. `packages/docs/sidebars.ts`에 문서 추가
3. 아래 가이드라인에 따라 내용 작성
4. `packages/docs`에서 `bun render-cards.ts` 실행하여 소셜 미리보기 카드 생성

**페이지당 하나의 API**: 각 함수나 API는 전용 문서 페이지가 있어야 합니다.

**공개 API만**: 문서는 공개 API 전용입니다.

**모든 필드에 제목 사용**: 최상위 속성에는 `###`, 중첩 속성에는 `####` 사용.

## 언어 가이드라인

- **간결하게 유지**: 불필요한 단어는 정보 손실을 야기
- **용어에 링크**: Remotion 특정 용어는 용어 페이지 사용
- **감정 표현 피하기**: "좋습니다! 다음으로 넘어가죠..."와 같은 필러 제거
- **"you"로 지칭**: "we" 아님
- **쉽다고 가정하지 않기**: "simply"와 "just" 피하기

## 코드 스니펫

### 타입 안전 스니펫 (권장)

`twoslash`를 사용하여 TypeScript에 대해 스니펫 확인:

````md
```ts twoslash
import {useCurrentFrame} from 'remotion';
const frame = useCurrentFrame();
```
````

### Import 숨기기

설정 코드를 숨기려면 `// ---cut---` 사용:

````md
```ts twoslash
import {useCurrentFrame} from 'remotion';
// ---cut---
const frame = useCurrentFrame();
```
````

## 특수 컴포넌트

### AvailableFrom

기능이 추가된 시점 표시:

```md
## myFunction()<AvailableFrom v="4.0.123" />
```

### 선택적 매개변수

선택적 매개변수 제목에 `?` 추가:

```md
### onError?

오류 발생 시 호출됨. 기본값: 오류가 throw됨.
```

## 문서 검증

```bash
# 모노레포 루트에서
bun run build-docs
```

MDX 구문, twoslash 스니펫, 깨진 링크를 검증합니다.
