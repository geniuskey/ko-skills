---
name: payload-translations
description: "Payload CMS에서 번역 생성 가이드입니다. 코어 패키지나 플러그인에 새 번역 문자열 추가 시 사용합니다. 번역 워크플로우와 새 플러그인 번역 스캐폴딩을 다룹니다."
---

# Payload CMS 번역 생성

Payload는 코어 패키지와 플러그인을 위한 별도의 번역 시스템을 유지합니다.

## 코어 번역

코어 Payload 패키지(ui, payload, next)용:

1. **영어 번역 추가**
   ```typescript
   // packages/translations/src/languages/en.ts
   export const en = {
     newKey: 'New translation string',
   }
   ```

2. **클라이언트 키 경로 추가** (브라우저 접근 가능한 경우)
   ```typescript
   // packages/translations/src/clientKeys.ts
   // 콜론 표기법 사용
   'namespace:newKey'
   ```

3. **번역 생성**
   ```bash
   cd tools/scripts
   pnpm generateTranslations:core
   ```

## 플러그인 번역

플러그인 패키지용:

1. **번역 폴더 존재 확인**
   ```
   packages/plugin-{name}/src/translations/
   ```

2. **영어 번역 추가** (플러그인 이름으로 네임스페이스 지정)
   ```typescript
   // packages/plugin-{name}/src/translations/languages/en.ts
   export const en = {
     pluginName: {
       newKey: 'Plugin translation',
     },
   }
   ```

3. **번역 생성**
   ```bash
   cd tools/scripts
   pnpm generateTranslations:plugin-{name}
   ```

## 새 플러그인 번역 스캐폴딩

플러그인에 번역 인프라가 없는 경우 생성:

```
packages/plugin-{name}/src/translations/
├── types.ts          # 번역 타입 정의
├── index.ts          # 번역 및 타입 내보내기
└── languages/
    └── en.ts         # 영어 원본 문자열
```

추가로 생성:
- `tools/scripts/src/generateTranslations/plugin-{name}.ts`
- `tools/scripts/package.json`에 npm 스크립트 추가

## 요구 사항

**환경 변수 필수:**
```bash
export OPENAI_KEY=your_key
```

시스템은 OpenAI를 사용하여 영어 원본 문자열을 다른 언어로 자동 번역합니다.
