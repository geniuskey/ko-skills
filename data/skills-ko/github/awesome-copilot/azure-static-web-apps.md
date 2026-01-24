---
name: azure-static-web-apps
description: "SWA CLI를 사용하여 Azure Static Web Apps를 생성, 구성 및 배포하는 것을 돕습니다. 정적 사이트를 Azure에 배포하거나, SWA 로컬 개발을 설정하거나, staticwebapp.config.json을 구성하거나, SWA에 Azure Functions API를 추가하거나, Static Web Apps용 GitHub Actions CI/CD를 설정할 때 사용합니다."
---

## 개요

Azure Static Web Apps(SWA)는 선택적 서버리스 API 백엔드와 함께 정적 프론트엔드를 호스팅합니다. SWA CLI(`swa`)는 로컬 개발 에뮬레이션 및 배포 기능을 제공합니다.

**주요 기능:**
- API 프록시 및 인증 시뮬레이션이 있는 로컬 에뮬레이터
- 프레임워크 자동 감지 및 구성
- Azure로 직접 배포
- 데이터베이스 연결 지원

**구성 파일:**
- `swa-cli.config.json` - CLI 설정, **`swa init`으로 생성** (수동으로 생성하지 않음)
- `staticwebapp.config.json` - 런타임 구성 (라우트, 인증, 헤더, API 런타임) - 수동으로 생성 가능

## 일반 지침

### 설치

```bash
npm install -D @azure/static-web-apps-cli
```

확인: `npx swa --version`

### 빠른 시작 워크플로우

**중요: 항상 `swa init`을 사용하여 구성 파일을 생성합니다. `swa-cli.config.json`을 수동으로 생성하지 마세요.**

1. `swa init` - **필수 첫 단계** - 프레임워크를 자동 감지하고 `swa-cli.config.json`을 생성
2. `swa start` - `http://localhost:4280`에서 로컬 에뮬레이터 실행
3. `swa login` - Azure로 인증
4. `swa deploy` - Azure에 배포

### 구성 파일

**swa-cli.config.json** - `swa init`으로 생성, 수동으로 생성하지 않음:
- 프레임워크 감지와 함께 대화형 설정을 위해 `swa init` 실행
- 자동 감지된 기본값을 수락하려면 `swa init --yes` 실행
- 초기화 후 설정을 사용자 지정하려면 생성된 파일만 편집

생성된 구성 예시 (참고용):
```json
{
  "$schema": "https://aka.ms/azure/static-web-apps-cli/schema",
  "configurations": {
    "app": {
      "appLocation": ".",
      "apiLocation": "api",
      "outputLocation": "dist",
      "appBuildCommand": "npm run build",
      "run": "npm run dev",
      "appDevserverUrl": "http://localhost:3000"
    }
  }
}
```

**staticwebapp.config.json** (앱 소스 또는 출력 폴더에) - 런타임 구성을 위해 수동으로 생성 가능:
```json
{
  "navigationFallback": {
    "rewrite": "/index.html",
    "exclude": ["/images/*", "/css/*"]
  },
  "routes": [
    { "route": "/api/*", "allowedRoles": ["authenticated"] }
  ],
  "platform": {
    "apiRuntime": "node:20"
  }
}
```

## 명령줄 참조

### swa login

배포를 위해 Azure로 인증합니다.

```bash
swa login                              # 대화형 로그인
swa login --subscription-id <id>       # 특정 구독
swa login --clear-credentials          # 캐시된 자격 증명 지우기
```

### swa init

기존 프론트엔드 및 (선택적) API를 기반으로 새 SWA 프로젝트를 구성합니다. 프레임워크를 자동으로 감지합니다.

```bash
swa init                    # 대화형 설정
swa init --yes              # 기본값 수락
```

### swa build

프론트엔드 및/또는 API를 빌드합니다.

```bash
swa build                   # 구성을 사용하여 빌드
swa build --auto            # 자동 감지 및 빌드
swa build myApp             # 특정 구성 빌드
```

### swa start

로컬 개발 에뮬레이터를 시작합니다.

```bash
swa start                                    # outputLocation에서 서비스
swa start ./dist                             # 특정 폴더 서비스
swa start http://localhost:3000              # 개발 서버로 프록시
swa start ./dist --api-location ./api        # API 폴더와 함께
swa start http://localhost:3000 --run "npm start"  # 개발 서버 자동 시작
```

**일반적인 프레임워크 포트:**
| 프레임워크 | 포트 |
|-----------|------|
| React/Vue/Next.js | 3000 |
| Angular | 4200 |
| Vite | 5173 |

### swa deploy

Azure Static Web Apps에 배포합니다.

```bash
swa deploy                              # 구성을 사용하여 배포
swa deploy ./dist                       # 특정 폴더 배포
swa deploy --env production             # 프로덕션에 배포
swa deploy --deployment-token <TOKEN>   # 배포 토큰 사용
swa deploy --dry-run                    # 배포 없이 미리보기
```

## 시나리오

### 기존 프론트엔드 및 백엔드에서 SWA 생성

```bash
# 1. CLI 설치
npm install -D @azure/static-web-apps-cli

# 2. 초기화 - 필수: 자동 감지된 설정으로 swa-cli.config.json 생성
npx swa init              # 대화형 모드
# 또는
npx swa init --yes        # 자동 감지된 기본값 수락

# 3. 애플리케이션 빌드 (필요한 경우)
npm run build

# 4. 로컬 테스트 (swa-cli.config.json의 설정 사용)
npx swa start

# 5. 배포
npx swa login
npx swa deploy --env production
```

### Azure Functions 백엔드 추가

1. **API 폴더 생성:**
```bash
mkdir api && cd api
func init --worker-runtime node --model V4
func new --name message --template "HTTP trigger"
```

2. **예제 함수** (`api/src/functions/message.js`):
```javascript
const { app } = require('@azure/functions');

app.http('message', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    handler: async (request) => {
        const name = request.query.get('name') || 'World';
        return { jsonBody: { message: `Hello, ${name}!` } };
    }
});
```

3. **API 런타임 설정** - `staticwebapp.config.json`:
```json
{
  "platform": { "apiRuntime": "node:20" }
}
```

### GitHub Actions 배포 설정

1. Azure Portal 또는 Azure CLI를 통해 **SWA 리소스 생성**
2. **GitHub 리포지토리 연결** - 워크플로우 자동 생성 또는 수동 생성:

`.github/workflows/azure-static-web-apps.yml`:
```yaml
name: Azure Static Web Apps CI/CD

on:
  push:
    branches: [main]
  pull_request:
    types: [opened, synchronize, reopened, closed]
    branches: [main]

jobs:
  build_and_deploy:
    if: github.event_name == 'push' || (github.event_name == 'pull_request' && github.event.action != 'closed')
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build And Deploy
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          repo_token: ${{ secrets.GITHUB_TOKEN }}
          action: upload
          app_location: /
          api_location: api
          output_location: dist

  close_pr:
    if: github.event_name == 'pull_request' && github.event.action == 'closed'
    runs-on: ubuntu-latest
    steps:
      - uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          action: close
```

## 문제 해결

| 문제 | 해결 방법 |
|-------|----------|
| 클라이언트 라우트에서 404 | `staticwebapp.config.json`에 `rewrite: "/index.html"`로 `navigationFallback` 추가 |
| API가 404 반환 | `api` 폴더 구조 확인, `platform.apiRuntime` 설정 확인, 함수 exports 확인 |
| 빌드 출력을 찾을 수 없음 | `output_location`이 실제 빌드 출력 디렉토리와 일치하는지 확인 |
| 로컬에서 인증이 작동하지 않음 | `/.auth/login/<provider>`를 사용하여 인증 에뮬레이터 UI에 접근 |
| CORS 오류 | `/api/*` 아래의 API는 동일 출처; 외부 API는 CORS 헤더 필요 |
| 배포 토큰 만료 | Azure Portal → Static Web App → 배포 토큰 관리에서 재생성 |
