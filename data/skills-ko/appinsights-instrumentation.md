---
name: appinsights-instrumentation
description: "웹앱에 Azure App Insights로 유용한 텔레메트리 데이터를 전송하도록 계측합니다"
---

# AppInsights 계측

이 스킬은 앱의 상태를 더 잘 관찰할 수 있도록 웹앱의 텔레메트리 데이터를 Azure App Insights로 전송하는 기능을 활성화합니다.

## 이 스킬을 사용할 때

사용자가 웹앱에 텔레메트리를 활성화하고 싶을 때 이 스킬을 사용합니다.

## 전제 조건

워크스페이스의 앱은 다음 종류 중 하나여야 합니다:

- Azure에서 호스팅되는 ASP.NET Core 앱
- Azure에서 호스팅되는 Node.js 앱

## 가이드라인

### 컨텍스트 정보 수집

사용자가 텔레메트리 지원을 추가하려는 애플리케이션의 (프로그래밍 언어, 애플리케이션 프레임워크, 호스팅) 조합을 파악합니다. 이것이 애플리케이션을 계측하는 방법을 결정합니다. 소스 코드를 읽고 추측합니다. 모르는 것은 사용자에게 확인합니다. 반드시 사용자에게 애플리케이션이 어디에 호스팅되어 있는지 물어봐야 합니다 (예: 개인 컴퓨터, Azure App Service에서 코드로, Azure App Service에서 컨테이너로, Azure Container App에서 등).

### 가능하면 자동 계측 선호

앱이 Azure App Service에서 호스팅되는 C# ASP.NET Core 앱이라면, [AUTO 가이드](references/AUTO.md)를 사용하여 사용자가 앱을 자동 계측하도록 도와줍니다.

### 수동 계측

AppInsights 리소스를 생성하고 앱의 코드를 업데이트하여 수동으로 앱을 계측합니다.

#### AppInsights 리소스 생성

환경에 맞는 다음 옵션 중 하나를 사용합니다.

- 기존 Bicep 템플릿에 AppInsights 추가. 추가할 내용은 [examples/appinsights.bicep](examples/appinsights.bicep)을 참조합니다. 워크스페이스에 기존 Bicep 템플릿 파일이 있다면 이 옵션이 가장 좋습니다.
- Azure CLI 사용. App Insights 리소스를 생성하기 위해 실행할 Azure CLI 명령은 [scripts/appinsights.ps1](scripts/appinsights.ps1)을 참조합니다.

어떤 옵션을 선택하든, 리소스 관리를 쉽게 하기 위해 의미 있는 리소스 그룹에 App Insights 리소스를 생성하도록 권장합니다. 좋은 후보는 Azure에서 호스팅되는 앱의 리소스가 포함된 동일한 리소스 그룹입니다.

#### 애플리케이션 코드 수정

- 앱이 ASP.NET Core 앱이라면, C# 코드 수정 방법은 [ASPNETCORE 가이드](references/ASPNETCORE.md)를 참조합니다.
- 앱이 Node.js 앱이라면, JavaScript/TypeScript 코드 수정 방법은 [NODEJS 가이드](references/NODEJS.md)를 참조합니다.
- 앱이 Python 앱이라면, Python 코드 수정 방법은 [PYTHON 가이드](references/PYTHON.md)를 참조합니다.
