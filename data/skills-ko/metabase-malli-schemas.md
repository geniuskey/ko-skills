---
name: metabase-malli-schemas
description: "Metabase API 엔드포인트에 Malli 스키마 추가 가이드입니다. Clojure API 엔드포인트에 라우트 파라미터, 쿼리 파라미터, 요청 본문, 응답 스키마 추가 시 사용합니다."
---

# Metabase Malli 스키마 가이드

Metabase API 엔드포인트에 Malli 스키마를 균일하게 추가합니다.

## 빠른 체크리스트

1. 라우트 파라미터에 스키마가 있는가?
2. 쿼리 파라미터에 스키마가 있는가?
3. 요청 본문에 스키마가 있는가?
4. 응답에 스키마가 있는가?
5. 올바른 스키마 타입을 사용하는가?

## 기본 구조

```clojure
(mr/def ::item-id ms/PositiveInt)

(defendpoint GET "/:id"
  "ID로 항목 가져오기"
  [{:keys [id]} :- [:map [:id ::item-id]]
   {:keys [include-details]} :- [:map [:include-details {:optional true} :boolean]]
   _body :- [:map]
   :as _request]
  {:status 200
   :body (get-item id include-details)})
```

## 일반 스키마 타입

### `ms` 네임스페이스에서
- `ms/PositiveInt`
- `ms/NonBlankString`
- `ms/BooleanValue`
- `ms/KeywordOrString`

### 내장 Malli
- `:enum` - 고정 값
- `:maybe` - Nullable
- `:sequential` - 배열
- `:map` - 객체

## 파라미터 타입

| 타입 | 스키마 위치 |
|------|------------|
| 라우트 파라미터 | 첫 번째 구조분해 |
| 쿼리 파라미터 | 두 번째 구조분해 |
| 요청 본문 | `_body` 바인딩 |
| 응답 | 반환 값 |

## 일반적인 실수

1. nullable 필드에 `:maybe` 누락
2. 잘못된 검증 타이밍 (요청 vs 응답)
3. 선택 파라미터에 `:optional` 누락
4. `default` 대신 `db_default` 사용

## 검증 타이밍

- **요청 파라미터**: JSON 파싱 후 검증
- **응답 스키마**: JSON 직렬화 전 검증
