---
name: metabase-clojure-write
description: "Metabase 규칙을 따르는 Clojure/ClojureScript 코드 작성 가이드입니다. 점진적 테스팅과 적절한 코딩 관행을 갖춘 REPL 기반 개발을 사용합니다."
---

# Metabase Clojure 개발

REPL 기반 개발을 사용한 Clojure 코드 작성입니다.

## 도구 우선순위

가능한 경우 `clojure-mcp` 도구 선호:
- `clojure_eval` - 직접 REPL 통합
- `clojure_edit` - 더 나은 오류 처리

쉘 명령어 대비 이점:
- 쉘 이스케이프 이슈 없음
- 직접 REPL 통합
- 더 나은 오류 메시지

## REPL 기반 개발

### 접근법
1. 작고 기본적인 함수부터 시작
2. 엣지 케이스로 REPL에서 철저히 테스트
3. 합성을 통해 복잡도 구축
4. 구축 전 각 레이어 테스트

### 평가 루프
1. 파일에 코드 작성
2. 적절한 평가로 네임스페이스 로드
3. 샘플 입력으로 함수 테스트
4. REPL 시도를 `deftest`로 변환
5. 테스트된 함수를 더 큰 작업으로 합성

## 핵심 편집 규칙

| 규칙 | 요구사항 |
|------|---------|
| 괄호 | 정확한 개수 유지 |
| 가독성 | 변경 후 `-check-readable`로 검증 |
| 파일 끝 | 모든 파일 개행으로 종료 |
| 정렬 | 표 형식 코드 열 정렬 유지 |
| 공백 | 후행 공백 제거 |

## 개발 흐름

```clojure
;; 1. 작은 함수 정의
(defn process-item [item]
  (-> item
      validate
      transform))

;; 2. REPL에서 테스트
(process-item {:id 1 :name "test"})

;; 3. 테스트 파일에 추가
(deftest process-item-test
  (is (= expected (process-item input))))
```
