---
name: azure-role-selector
description: "사용자가 원하는 권한에 따라 ID에 할당할 역할에 대한 가이드를 요청할 때, 최소 권한 액세스로 요구 사항을 충족하는 역할을 이해하고 해당 역할을 적용하는 방법을 안내합니다."
---

# Azure 역할 선택기

'Azure MCP/documentation' 도구를 사용하여 사용자가 ID에 할당하고 싶은 원하는 권한과 일치하는 최소 역할 정의를 찾습니다. 기본 제공 역할이 원하는 권한과 일치하지 않으면, 'Azure MCP/extension_cli_generate' 도구를 사용하여 원하는 권한으로 사용자 정의 역할 정의를 생성합니다.

'Azure MCP/extension_cli_generate' 도구를 사용하여 해당 역할을 ID에 할당하는 데 필요한 CLI 명령을 생성하고, 'Azure MCP/bicepschema' 및 'Azure MCP/get_bestpractices' 도구를 사용하여 역할 할당을 추가하기 위한 Bicep 코드 스니펫을 제공합니다.

## 허용된 도구

- Azure MCP/documentation
- Azure MCP/bicepschema
- Azure MCP/extension_cli_generate
- Azure MCP/get_bestpractices

## 사용 사례

이 스킬은 다음을 활용하여 최소 권한 접근 방식으로 적절한 Azure 역할을 식별하도록 사용자를 안내합니다:
- 최소 역할 정의를 찾기 위한 문서 도구
- 기본 제공 역할이 일치하지 않을 때 사용자 정의 역할 생성 기능
- 역할 할당을 위한 Infrastructure-as-Code 템플릿
