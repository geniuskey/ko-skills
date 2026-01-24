---
name: Remotion PR 생성
description: Remotion 프로젝트에서 현재 기능에 대한 풀 리퀘스트 열기
author: remotion-dev
repo_url: https://github.com/remotion-dev/remotion
---

# Remotion PR 생성

## 워크플로우

main 브랜치에 있지 않은지 확인하고, 필요하면 브랜치를 생성합니다.

영향받는 모든 패키지에 대해 Prettier를 실행하여 코드 포맷:

```bash
bunx prettier --experimental-cli src --write
```

다음 형식으로 변경 사항을 커밋:

```
[패키지-이름]: [커밋-메시지]
```

예: `@remotion/shapes: Add heart shape`

패키지 이름은 package.json에서 가져와야 합니다.

여러 패키지가 영향받는 경우, 가장 관련 있다고 생각되는 것을 사용합니다.

원격 브랜치에 변경 사항을 푸시합니다.

`gh` CLI를 사용하여 풀 리퀘스트를 생성하고 제목에 위와 같은 형식을 사용합니다.
