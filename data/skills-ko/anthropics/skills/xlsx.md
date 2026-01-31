---
name: Excel 스프레드시트 처리
description: "수식, 차트, 서식, 데이터 분석을 포함한 Excel 스프레드시트 생성 및 분석."
tags:
  - Excel
  - 스프레드시트
  - 데이터
  - Python
  - Office
---

# Excel 스프레드시트 처리

수식, 서식, 데이터 분석을 포함한 Excel 스프레드시트 생성 및 분석.

## 핵심 요구사항

### 항상 수식 사용
"Python에서 값을 계산하고 하드코딩하는 대신 항상 Excel 수식을 사용하세요."

```python
# 좋음 - Excel 수식 사용
ws['C1'] = '=A1+B1'

# 나쁨 - 하드코딩된 값
ws['C1'] = 10 + 20
```

### 수식 오류 제로
모든 결과물에 수식 오류가 없어야 함:
- `#REF!` - 잘못된 참조
- `#DIV/0!` - 0으로 나눔
- `#VALUE!` - 잘못된 값 유형
- `#N/A` - 값을 찾을 수 없음
- `#NAME?` - 인식할 수 없는 수식 이름

## Python 라이브러리

### openpyxl - 전체 기능
```python
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Font, Alignment, PatternFill
from openpyxl.utils import get_column_letter

# 워크북 생성
wb = Workbook()
ws = wb.active

# 수식과 함께 데이터 추가
ws['A1'] = '수익'
ws['B1'] = 1000
ws['A2'] = '비용'
ws['B2'] = 600
ws['A3'] = '이익'
ws['B3'] = '=B1-B2'

# 서식
ws['A1'].font = Font(bold=True)
ws['B3'].font = Font(color='00FF00')

wb.save('report.xlsx')
```

### pandas - 데이터 분석
```python
import pandas as pd

# Excel 읽기
df = pd.read_excel('data.xlsx', sheet_name='Sheet1')

# 분석
summary = df.groupby('카테고리').agg({
    '금액': ['sum', 'mean', 'count']
})

# 서식과 함께 쓰기
with pd.ExcelWriter('output.xlsx', engine='openpyxl') as writer:
    df.to_excel(writer, sheet_name='데이터')
    summary.to_excel(writer, sheet_name='요약')
```

## 재무 모델 색상 코딩

| 색상 | 의미 |
|-------|---------|
| 파란색 텍스트 | 사용자 변경 가능 입력값 |
| 검은색 텍스트 | 수식 및 계산 |
| 녹색 텍스트 | 내부 워크시트 링크 |
| 빨간색 텍스트 | 외부 파일 참조 |
| 노란색 배경 | 핵심 가정 |

```python
from openpyxl.styles import Font, PatternFill

# 입력 셀 (파란색)
ws['A1'].font = Font(color='0000FF')

# 수식 셀 (검은색)
ws['B1'].font = Font(color='000000')

# 핵심 가정 (노란색)
ws['C1'].fill = PatternFill(start_color='FFFF00', fill_type='solid')
```

## 숫자 서식

```python
# 통화
ws['A1'].number_format = '₩#,##0'

# 백분율
ws['B1'].number_format = '0.0%'

# 음수는 괄호로
ws['C1'].number_format = '#,##0;(#,##0)'

# 날짜
ws['D1'].number_format = 'YYYY-MM-DD'

# 연도는 텍스트로
ws['E1'] = '2024'
```

## 자주 쓰는 수식

```excel
=SUM(A1:A10)           # 범위 합계
=AVERAGE(A1:A10)       # 평균
=VLOOKUP(A1,B:C,2,0)   # 세로 찾기
=IF(A1>0,"예","아니오") # 조건문
=SUMIF(A:A,"*",B:B)    # 조건부 합계
=INDEX(B:B,MATCH(A1,A:A,0))  # 인덱스 매치
```

## 차트

```python
from openpyxl.chart import BarChart, Reference

chart = BarChart()
data = Reference(ws, min_col=2, min_row=1, max_row=5)
cats = Reference(ws, min_col=1, min_row=2, max_row=5)
chart.add_data(data, titles_from_data=True)
chart.set_categories(cats)
chart.title = "지역별 매출"

ws.add_chart(chart, "D1")
```

## 출처 문서화

하드코딩된 값은 문서화 필요:
```
출처: [시스템/문서], [날짜], [참조], [URL]
```

예시:
```python
# 국세청 세율표 2024년 기준
ws['A1'] = 0.22  # 주석: 출처: 국세청 세율표, 2024-01-01
```

## 모범 사례

- [ ] 하드코딩 계산 대신 수식 사용
- [ ] 수식 오류 제로
- [ ] 일관된 숫자 서식
- [ ] 모든 하드코딩 값 문서화
- [ ] 입력값과 계산값 색상 구분
- [ ] Microsoft Excel에서 테스트
