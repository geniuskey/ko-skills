---
name: Nx 제너레이터 실행
description: workspace-plugin 제너레이터 우선순위로 Nx 제너레이터 실행. 코드 생성, 새 기능 스캐폴딩, 모노레포의 반복 작업 자동화 시 사용하세요.
author: nrwl
repo_url: https://github.com/nrwl/nx
---

# Nx 제너레이터 실행

이 스킬은 내부 도구인 workspace-plugin 제너레이터에 특별히 초점을 맞춰 Nx 제너레이터를 효율적으로 실행하도록 도와줍니다.

## 제너레이터 우선순위 목록

다음 우선순위로 실행할 제너레이터를 선택하세요:

### Workspace-Plugin 제너레이터 (높은 우선순위)

`tools/workspace-plugin/`에 있는 커스텀 내부 도구입니다.

### Core Nx 제너레이터 (표준)

workspace-plugin 제너레이터가 맞지 않을 때만 사용:

- `nx generate @nx/devkit:...` - DevKit 유틸리티
- `nx generate @nx/node:...` - Node.js 라이브러리
- `nx generate @nx/react:...` - React 컴포넌트 및 앱
- 프레임워크별 제너레이터

## 제너레이터 실행 방법

1. **사용 가능한 제너레이터 목록**

2. **제너레이터 스키마 가져오기** (사용 가능한 옵션 확인):
   nx_generator_schema 도구로 더 많은 정보 얻기

3. **제너레이터 실행**:
   ```bash
   nx generate [generator-path] [options]
   ```

4. **변경 사항 확인**:
   - 생성된 파일 검토
   - 테스트 실행: `nx affected -t test`
   - 코드 포맷: `npx prettier --write [files]`

## 모범 사례

- 항상 workspace-plugin을 먼저 확인 - 커스텀 솔루션이 있음
- 적용 전 변경 사항 미리보기에 `--dry-run` 플래그 사용
- 생성된 코드 즉시 Prettier로 포맷
- 생성 후 영향받는 프로젝트 테스트
- 제너레이터 변경과 수동 편집을 별도로 커밋

## 예시

### Maven 버전 업데이트

```bash
nx generate @nx/workspace-plugin:bump-maven-version \
  --newVersion 0.0.10 \
  --nxVersion 22.1.0-beta.7
```

### 새 플러그인 생성

```bash
nx generate @nx/workspace-plugin:create-nodes-plugin \
  --name my-custom-plugin
```

## 이 스킬 사용 시점

- 새 코드나 프로젝트 생성
- 새 기능이나 라이브러리 스캐폴딩
- 반복적인 설정 작업 자동화
- 내부 도구 및 구성 업데이트
- 마이그레이션 또는 버전 업데이트 생성
