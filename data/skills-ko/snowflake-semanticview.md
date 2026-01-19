---
name: snowflake-semanticview
description: "Snowflake CLI(snow)를 사용하여 Snowflake 시맨틱 뷰를 생성, 변경 및 검증합니다. CREATE/ALTER SEMANTIC VIEW로 시맨틱 뷰/시맨틱 레이어 정의를 빌드하거나 문제를 해결하거나, CLI를 통해 Snowflake에 대해 시맨틱 뷰 DDL을 검증하거나, Snowflake CLI 설치 및 연결 설정을 안내할 때 사용합니다."
---

# Snowflake 시맨틱 뷰

## 일회성 설정

- 새 터미널을 열고 `snow --help`를 실행하여 Snowflake CLI 설치를 확인합니다.
- Snowflake CLI가 없거나 사용자가 설치할 수 없다면, https://docs.snowflake.com/en/developer-guide/snowflake-cli/installation/installation 으로 안내합니다.
- https://docs.snowflake.com/en/developer-guide/snowflake-cli/connecting/configure-connections#add-a-connection 에 따라 `snow connection add`로 Snowflake 연결을 구성합니다.
- 모든 검증 및 실행 단계에 구성된 연결을 사용합니다.

## 각 시맨틱 뷰 요청에 대한 워크플로우

1. 대상 데이터베이스, 스키마, 역할, 웨어하우스 및 최종 시맨틱 뷰 이름을 확인합니다.
2. 모델이 스타 스키마(적합한 차원이 있는 팩트)를 따르는지 확인합니다.
3. 공식 구문을 사용하여 시맨틱 뷰 DDL을 작성합니다:
   - https://docs.snowflake.com/en/sql-reference/sql/create-semantic-view
4. 각 차원, 팩트 및 메트릭에 대한 동의어와 주석을 채웁니다:
   - 먼저 Snowflake 테이블/뷰/컬럼 주석을 읽습니다 (선호하는 소스):
     - https://docs.snowflake.com/en/sql-reference/sql/comment
   - 주석이나 동의어가 없다면, 생성할 수 있는지, 사용자가 텍스트를 제공하고 싶은지, 승인을 위해 제안을 작성해야 하는지 묻습니다.
5. DISTINCT 및 LIMIT(최대 1000행)가 있는 SELECT 문을 사용하여 팩트 테이블과 차원 테이블 간의 관계를 발견하고, 컬럼 데이터 유형을 식별하고, 컬럼에 대해 더 의미 있는 주석과 동의어를 만듭니다.
6. 동일한 데이터베이스와 스키마를 유지하면서 임시 검증 이름을 만듭니다 (예: `__tmp_validate` 추가).
7. 최종화하기 전에 항상 Snowflake CLI를 통해 DDL을 Snowflake로 보내 검증합니다:
   - `snow sql`을 사용하여 구성된 연결로 문을 실행합니다.
   - 버전에 따라 플래그가 다르면 `snow sql --help`를 확인하고 표시된 연결 옵션을 사용합니다.
8. 검증이 실패하면 DDL을 반복하고 성공할 때까지 검증 단계를 다시 실행합니다.
9. 실제 시맨틱 뷰 이름을 사용하여 최종 DDL(생성 또는 변경)을 적용합니다.
10. 예상대로 작동하는지 확인하기 위해 최종 시맨틱 뷰에 대해 샘플 쿼리를 실행합니다. https://docs.snowflake.com/en/user-guide/views-semantic/querying#querying-a-semantic-view 에서 볼 수 있듯이 다른 SQL 구문이 있습니다

예:

```SQL
SELECT * FROM SEMANTIC_VIEW(
    my_semview_name
    DIMENSIONS customer.customer_market_segment
    METRICS orders.order_average_value
)
ORDER BY customer_market_segment;
```

11. 검증 중에 생성된 임시 시맨틱 뷰를 정리합니다.

## 동의어 및 주석 (필수)

- 동의어와 주석에 시맨틱 뷰 구문을 사용합니다:

```
WITH SYNONYMS [ = ] ( 'synonym' [ , ... ] )
COMMENT = 'comment_about_dim_fact_or_metric'
```

- 동의어는 정보 제공용으로만 취급합니다; 다른 곳에서 차원, 팩트 또는 메트릭을 참조하는 데 사용하지 마세요.
- Snowflake 주석을 동의어와 주석의 선호하는 첫 번째 소스로 사용합니다.
- Snowflake 주석이 없다면, 생성할 수 있는지, 사용자가 텍스트를 제공하고 싶은지, 승인을 위해 제안을 작성해야 하는지 묻습니다.
- 사용자 승인 없이 동의어나 주석을 만들지 마세요.

## 검증 패턴 (필수)

- 검증을 건너뛰지 마세요. 최종으로 제시하기 전에 항상 Snowflake CLI로 Snowflake에 대해 DDL을 실행합니다.
- 실제 뷰를 덮어쓰지 않도록 검증에 임시 이름을 선호합니다.

## CLI 검증 예 (템플릿)

```bash
# 플레이스홀더를 실제 값으로 바꾸세요.
snow sql -q "<CREATE OR ALTER SEMANTIC VIEW ...>" --connection <connection_name>
```

버전에서 CLI가 다른 연결 플래그를 사용하면:

```bash
snow sql --help
```

## 참고 사항

- 설치 및 연결 설정을 일회성 단계로 취급하되, 첫 번째 검증 전에 완료되었는지 확인합니다.
- 이름을 제외하고 최종 시맨틱 뷰 정의를 검증된 임시 정의와 동일하게 유지합니다.
- 동의어나 주석을 생략하지 마세요; 구문에서 선택 사항이더라도 완전성을 위해 필수로 간주합니다.
