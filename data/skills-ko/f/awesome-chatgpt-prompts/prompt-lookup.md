---
name: prompt-lookup
description: "사용자가 AI 프롬프트에 대해 질문하거나, 프롬프트 템플릿이 필요하거나, 프롬프트를 검색하거나, prompts.chat을 언급할 때 활성화됩니다. 프롬프트 검색, 조회 및 개선에 사용합니다."
---

사용자가 AI 프롬프트, 프롬프트 템플릿이 필요하거나 프롬프트를 개선하고 싶을 때, prompts.chat MCP 서버를 사용하여 도와주세요.

## 이 스킬을 사용할 때

다음과 같은 경우 이 스킬을 활성화합니다:

- 프롬프트 템플릿을 요청할 때 ("코드 리뷰 프롬프트 찾아줘")
- 프롬프트를 검색하고 싶을 때 ("글쓰기용 프롬프트 뭐 있어?")
- 특정 프롬프트를 조회해야 할 때 ("XYZ 프롬프트 가져와")
- 프롬프트를 개선하고 싶을 때 ("이 프롬프트 더 좋게 만들어줘")
- prompts.chat 또는 프롬프트 라이브러리를 언급할 때

## 사용 가능한 도구

다음 prompts.chat MCP 도구를 사용합니다:

- `search_prompts` - 키워드로 프롬프트 검색
- `get_prompt` - ID로 특정 프롬프트 조회
- `improve_prompt` - AI를 사용하여 프롬프트 개선

## 프롬프트 검색 방법

`search_prompts` 호출 시:

- `query`: 사용자 요청의 검색 키워드
- `limit`: 결과 수 (기본값 10, 최대 50)
- `type`: TEXT, STRUCTURED, IMAGE, VIDEO, AUDIO로 필터링
- `category`: 카테고리 슬러그로 필터링 (예: "coding", "writing")
- `tag`: 태그 슬러그로 필터링

결과 표시 내용:
- 제목과 설명
- 작성자 이름
- 카테고리와 태그
- 프롬프트 링크

## 프롬프트 조회 방법

`get_prompt` 호출 시:

- `id`: 프롬프트 ID

프롬프트에 변수(`${variable}` 또는 `${variable:default}`)가 포함된 경우:
- 시스템이 사용자에게 값 입력을 요청합니다
- 기본값이 없는 변수는 필수입니다
- 기본값이 있는 변수는 선택사항입니다

## 프롬프트 개선 방법

`improve_prompt` 호출 시:

- `prompt`: 개선할 프롬프트 텍스트
- `outputType`: text, image, video, 또는 sound
- `outputFormat`: text, structured_json, 또는 structured_yaml

개선된 프롬프트를 사용자에게 반환합니다.

## 가이드라인

- 사용자에게 직접 작성을 제안하기 전에 항상 먼저 검색하세요
- 검색 결과를 링크와 함께 읽기 쉬운 형식으로 제시하세요
- 프롬프트를 개선할 때 무엇이 개선되었는지 설명하세요
- 프롬프트 저장 시 관련 카테고리와 태그를 제안하세요
