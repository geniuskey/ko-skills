---
name: Rust 코딩 가이드라인
description: "Rust 코드 스타일이나 모범 사례에 대해 물어볼 때 사용하세요. 키워드: 네이밍, 포맷팅, 주석, clippy, rustfmt, 린트, 코드 스타일, 모범 사례, 코드 리뷰, 네이밍 규칙"
---

# Rust 코딩 가이드라인 (핵심 50개 규칙)

## 네이밍 (Rust 특화)

| 규칙 | 가이드라인 |
|------|-----------|
| `get_` 접두사 없음 | `fn get_name()` 아닌 `fn name()` |
| Iterator 규칙 | `iter()` / `iter_mut()` / `into_iter()` |
| 변환 네이밍 | `as_` (저렴한 &), `to_` (비용이 드는), `into_` (소유권) |
| 정적 변수 접두사 | `static`에는 `G_CONFIG`, `const`에는 접두사 없음 |

## 데이터 타입

| 규칙 | 가이드라인 |
|------|-----------|
| newtype 사용 | 도메인 의미론을 위해 `struct Email(String)` |
| 슬라이스 패턴 선호 | `if let [first, .., last] = slice` |
| 사전 할당 | `Vec::with_capacity()`, `String::with_capacity()` |
| Vec 남용 피하기 | 고정 크기에는 배열 사용 |

## 문자열

| 규칙 | 가이드라인 |
|------|-----------|
| 바이트 선호 | ASCII일 때 `s.chars()` 대신 `s.bytes()` |
| `Cow<str>` 사용 | 빌린 데이터를 수정할 수 있을 때 |
| `format!` 사용 | `+`로 문자열 연결 대신 |
| 중첩 반복 피하기 | 문자열의 `contains()`는 O(n*m) |

## 오류 처리

| 규칙 | 가이드라인 |
|------|-----------|
| `?` 전파 사용 | `try!()` 매크로 대신 |
| `unwrap()` 대신 `expect()` | 값이 보장될 때 |
| 불변식에 어설션 | 함수 진입 시 `assert!` |

## 메모리

| 규칙 | 가이드라인 |
|------|-----------|
| 의미 있는 라이프타임 | `'a` 대신 `'src`, `'ctx` |
| RefCell에 `try_borrow()` | 패닉 방지 |
| 변환에 섀도잉 | `let x = x.parse()?` |

## 동시성

| 규칙 | 가이드라인 |
|------|-----------|
| 락 순서 식별 | 데드락 방지 |
| 기본 타입에 Atomic | bool/usize에 Mutex 대신 |
| 메모리 순서 신중히 | Relaxed/Acquire/Release/SeqCst |

## 비동기

| 규칙 | 가이드라인 |
|------|-----------|
| CPU 바운드에는 동기 | 비동기는 I/O용 |
| await에서 락 유지 금지 | 스코프 가드 사용 |

## 더 이상 사용하지 않음 → 더 나은 대안

| 더 이상 사용 X | 더 나은 대안 | 버전 |
|------------|--------|-------|
| `lazy_static!` | `std::sync::OnceLock` | 1.70 |
| `once_cell::Lazy` | `std::sync::LazyLock` | 1.80 |
| `std::sync::mpsc` | `crossbeam::channel` | - |
| `failure`/`error-chain` | `thiserror`/`anyhow` | - |
| `try!()` | `?` 연산자 | 2018 |

## 빠른 참조

```
네이밍: snake_case (fn/var), CamelCase (type), SCREAMING_CASE (const)
포맷: rustfmt (그냥 사용하세요)
문서: public 항목에 ///, 모듈 문서에 //!
린트: #![warn(clippy::all)]
```
