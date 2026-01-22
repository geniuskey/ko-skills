---
name: Rust 일일 리포트
description: "Rust 뉴스와 일간/주간/월간 리포트에 사용하세요. 트리거: rust 뉴스, rust daily, rust weekly, TWIR, rust blog"
---

# Rust 일일 리포트

시간 범위별로 필터링된 Rust 커뮤니티 업데이트를 가져옵니다.

## 데이터 소스

| 카테고리 | 소스 |
|----------|---------|
| 에코시스템 | Reddit r/rust, This Week in Rust |
| 공식 | blog.rust-lang.org, Inside Rust |
| 재단 | rustfoundation.org (뉴스, 블로그, 이벤트) |

## 파라미터

- `time_range`: day | week | month (기본값: week)
- `category`: all | ecosystem | official | foundation

## 출력 형식

```markdown
# Rust {주간|일간|월간} 리포트

**기간:** {시작} - {끝}

## 에코시스템
| 점수 | 제목 | 링크 |

## 공식
| 날짜 | 제목 | 요약 |

## 재단
| 날짜 | 제목 | 요약 |
```

## 검증

- 각 소스에서 최소 1개의 결과가 있어야 하며, 그렇지 않으면 "업데이트 없음" 표시
- 가져오기 실패 시, 대체 도구로 재시도
