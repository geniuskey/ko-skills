---
name: nuget-manager
description: ".NET 프로젝트/솔루션에서 NuGet 패키지를 관리합니다. NuGet 패키지 버전을 추가, 제거 또는 업데이트할 때 이 스킬을 사용합니다. 패키지 관리에 `dotnet` CLI 사용을 강제하고 버전 업데이트 시에만 직접 파일 편집을 위한 엄격한 절차를 제공합니다."
---

# NuGet 관리자

## 개요

이 스킬은 .NET 프로젝트 전반에서 NuGet 패키지의 일관되고 안전한 관리를 보장합니다. 프로젝트 무결성을 유지하기 위해 `dotnet` CLI 사용을 우선시하고 버전 업데이트를 위한 엄격한 검증 및 복원 워크플로우를 강제합니다.

## 전제 조건

- .NET SDK 설치됨 (일반적으로 .NET 8.0 SDK 이상 또는 대상 솔루션과 호환되는 버전).
- `PATH`에서 `dotnet` CLI 사용 가능.
- `jq` (JSON 프로세서) 또는 PowerShell (`dotnet package search`를 사용한 버전 검증용).

## 핵심 규칙

1. 패키지를 **추가**하거나 **제거**하기 위해 `.csproj`, `.props` 또는 `Directory.Packages.props` 파일을 직접 편집하지 **마세요**. 항상 `dotnet add package` 및 `dotnet remove package` 명령을 사용하세요.
2. **직접 편집**은 기존 패키지의 **버전 변경** 시에만 허용됩니다.
3. **버전 업데이트**는 필수 워크플로우를 따라야 합니다:
   - NuGet에 대상 버전이 존재하는지 확인.
   - 버전이 프로젝트별(`.csproj`) 또는 중앙에서(`Directory.Packages.props`) 관리되는지 확인.
   - 적절한 파일에서 버전 문자열 업데이트.
   - 호환성을 확인하기 위해 즉시 `dotnet restore` 실행.

## 워크플로우

### 패키지 추가
`dotnet add [<PROJECT>] package <PACKAGE_NAME> [--version <VERSION>]` 사용.
예: `dotnet add src/MyProject/MyProject.csproj package Newtonsoft.Json`

### 패키지 제거
`dotnet remove [<PROJECT>] package <PACKAGE_NAME>` 사용.
예: `dotnet remove src/MyProject/MyProject.csproj package Newtonsoft.Json`

### 패키지 버전 업데이트
버전을 업데이트할 때 다음 단계를 따르세요:

1. **버전 존재 확인**:
   정확한 일치와 JSON 형식으로 `dotnet package search` 명령을 사용하여 버전이 존재하는지 확인.
   `jq` 사용:
   `dotnet package search <PACKAGE_NAME> --exact-match --format json | jq -e '.searchResult[].packages[] | select(.version == "<VERSION>")'`
   PowerShell 사용:
   `(dotnet package search <PACKAGE_NAME> --exact-match --format json | ConvertFrom-Json).searchResult.packages | Where-Object { $_.version -eq "<VERSION>" }`

2. **버전 관리 확인**:
   - 솔루션 루트에서 `Directory.Packages.props` 검색. 있다면 `<PackageVersion Include="Package.Name" Version="1.2.3" />`를 통해 거기서 버전 관리.
   - 없다면 개별 `.csproj` 파일에서 `<PackageReference Include="Package.Name" Version="1.2.3" />` 확인.

3. **변경 적용**:
   식별된 파일을 새 버전 문자열로 수정.

4. **안정성 확인**:
   프로젝트 또는 솔루션에서 `dotnet restore` 실행. 오류가 발생하면 변경을 되돌리고 조사.

## 예제

### 사용자: "WebApi 프로젝트에 Serilog 추가"
**작업**: `dotnet add src/WebApi/WebApi.csproj package Serilog` 실행.

### 사용자: "전체 솔루션에서 Newtonsoft.Json을 13.0.3으로 업데이트"
**작업**:
1. 13.0.3이 존재하는지 확인: `dotnet package search Newtonsoft.Json --exact-match --format json` (출력을 파싱하여 "13.0.3"이 있는지 확인).
2. 정의된 위치 찾기 (예: `Directory.Packages.props`).
3. 버전을 업데이트하도록 파일 편집.
4. `dotnet restore` 실행.
