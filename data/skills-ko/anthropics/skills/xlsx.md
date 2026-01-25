---
name: Excel 문서 처리
description: "수식, 서식, 데이터 분석, 시각화를 지원하는 종합 스프레드시트 생성, 편집 및 분석 도구입니다. Claude가 스프레드시트(.xlsx, .xlsm, .csv, .tsv 등)로 다음 작업을 수행해야 할 때 사용합니다: (1) 수식과 서식이 있는 새 스프레드시트 생성, (2) 데이터 읽기 또는 분석, (3) 수식을 유지하면서 기존 스프레드시트 수정, (4) 스프레드시트에서 데이터 분석 및 시각화, 또는 (5) 수식 재계산"
license: 전체 약관은 LICENSE.txt 참조
---

# 출력물 요구사항

## 모든 Excel 파일

### 수식 오류 제로
- 모든 Excel 모델은 수식 오류(#REF!, #DIV/0!, #VALUE!, #N/A, #NAME?) 없이 제공되어야 합니다

### 기존 템플릿 유지 (템플릿 업데이트 시)
- 파일 수정 시 기존 형식, 스타일, 규칙을 정확히 따르세요
- 이미 정해진 패턴이 있는 파일에 표준화된 서식을 강제로 적용하지 마세요
- 기존 템플릿 규칙이 항상 이 가이드라인보다 우선합니다

## 재무 모델

### 색상 코딩 표준
사용자 또는 기존 템플릿에서 달리 명시하지 않는 한

#### 업계 표준 색상 규칙
- **파란색 텍스트 (RGB: 0,0,255)**: 하드코딩된 입력값, 사용자가 시나리오에 따라 변경할 숫자
- **검은색 텍스트 (RGB: 0,0,0)**: 모든 수식과 계산
- **녹색 텍스트 (RGB: 0,128,0)**: 같은 통합 문서 내 다른 워크시트에서 가져오는 링크
- **빨간색 텍스트 (RGB: 255,0,0)**: 다른 파일로의 외부 링크
- **노란색 배경 (RGB: 255,255,0)**: 주의가 필요한 주요 가정 또는 업데이트가 필요한 셀

### 숫자 서식 표준

#### 필수 서식 규칙
- **연도**: 텍스트 문자열로 서식 지정 (예: "2024"가 아닌 "2,024"로 표시되면 안 됨)
- **통화**: $#,##0 형식 사용; 헤더에 항상 단위 명시 ("매출 ($mm)")
- **0**: 백분율을 포함하여 모든 0을 "-"로 표시하는 숫자 서식 사용 (예: "$#,##0;($#,##0);-")
- **백분율**: 기본적으로 0.0% 형식 (소수점 한 자리)
- **배수**: 밸류에이션 배수(EV/EBITDA, P/E)는 0.0x 형식
- **음수**: 마이너스 -123이 아닌 괄호 (123) 사용

### 수식 작성 규칙

#### 가정 배치
- 모든 가정(성장률, 마진, 배수 등)을 별도의 가정 셀에 배치
- 수식에 하드코딩된 값 대신 셀 참조 사용
- 예: =B5*1.05 대신 =B5*(1+$B$6) 사용

#### 수식 오류 방지
- 모든 셀 참조가 올바른지 확인
- 범위에서 하나씩 어긋나는 오류 확인
- 모든 예측 기간에서 일관된 수식 보장
- 극단적인 경우(0 값, 음수)로 테스트
- 의도하지 않은 순환 참조가 없는지 확인

#### 하드코드 문서화 요구사항
- 셀 옆에 주석 또는 (테이블 끝인 경우) 셀 안에 작성. 형식: "출처: [시스템/문서], [날짜], [구체적 참조], [해당되는 경우 URL]"
- 예시:
  - "출처: Company 10-K, FY2024, 45페이지, 매출 주석, [SEC EDGAR URL]"
  - "출처: Company 10-Q, Q2 2025, Exhibit 99.1, [SEC EDGAR URL]"
  - "출처: Bloomberg Terminal, 2025/8/15, AAPL US Equity"
  - "출처: FactSet, 2025/8/20, Consensus Estimates Screen"

# XLSX 생성, 편집 및 분석

## 개요

사용자가 .xlsx 파일을 생성, 편집 또는 분석해 달라고 요청할 수 있습니다. 각 작업에 따라 사용할 수 있는 도구와 워크플로우가 다릅니다.

## 중요 요구사항

**수식 재계산에 LibreOffice 필요**: 수식 값을 재계산하기 위해 `recalc.py` 스크립트를 사용하는 LibreOffice가 설치되어 있다고 가정할 수 있습니다. 스크립트는 첫 실행 시 자동으로 LibreOffice를 구성합니다.

## 데이터 읽기 및 분석

### pandas로 데이터 분석
데이터 분석, 시각화 및 기본 작업에는 강력한 데이터 조작 기능을 제공하는 **pandas**를 사용하세요:

```python
import pandas as pd

# Excel 읽기
df = pd.read_excel('file.xlsx')  # 기본: 첫 번째 시트
all_sheets = pd.read_excel('file.xlsx', sheet_name=None)  # 모든 시트를 딕셔너리로

# 분석
df.head()      # 데이터 미리보기
df.info()      # 열 정보
df.describe()  # 통계

# Excel 쓰기
df.to_excel('output.xlsx', index=False)
```

## Excel 파일 워크플로우

## 중요: 하드코딩된 값이 아닌 수식 사용

**항상 Python에서 값을 계산하고 하드코딩하는 대신 Excel 수식을 사용하세요.** 이렇게 하면 스프레드시트가 동적으로 유지되고 업데이트 가능해집니다.

### ❌ 잘못된 방법 - 계산된 값 하드코딩
```python
# 나쁨: Python에서 계산하고 결과를 하드코딩
total = df['Sales'].sum()
sheet['B10'] = total  # 5000을 하드코딩

# 나쁨: Python에서 성장률 계산
growth = (df.iloc[-1]['Revenue'] - df.iloc[0]['Revenue']) / df.iloc[0]['Revenue']
sheet['C5'] = growth  # 0.15를 하드코딩

# 나쁨: 평균을 Python으로 계산
avg = sum(values) / len(values)
sheet['D20'] = avg  # 42.5를 하드코딩
```

### ✅ 올바른 방법 - Excel 수식 사용
```python
# 좋음: Excel이 합계를 계산하도록
sheet['B10'] = '=SUM(B2:B9)'

# 좋음: Excel 수식으로 성장률
sheet['C5'] = '=(C4-C2)/C2'

# 좋음: Excel 함수로 평균
sheet['D20'] = '=AVERAGE(D2:D19)'
```

이는 모든 계산(합계, 백분율, 비율, 차이 등)에 적용됩니다. 스프레드시트는 원본 데이터가 변경될 때 재계산할 수 있어야 합니다.

## 일반 워크플로우
1. **도구 선택**: 데이터용 pandas, 수식/서식용 openpyxl
2. **생성/로드**: 새 통합 문서 생성 또는 기존 파일 로드
3. **수정**: 데이터, 수식, 서식 추가/편집
4. **저장**: 파일에 쓰기
5. **수식 재계산 (수식 사용 시 필수)**: recalc.py 스크립트 사용
   ```bash
   python recalc.py output.xlsx
   ```
6. **오류 확인 및 수정**:
   - 스크립트가 오류 세부 정보가 담긴 JSON을 반환
   - `status`가 `errors_found`이면 `error_summary`에서 특정 오류 유형과 위치 확인
   - 식별된 오류를 수정하고 다시 재계산
   - 수정해야 할 일반적인 오류:
     - `#REF!`: 잘못된 셀 참조
     - `#DIV/0!`: 0으로 나누기
     - `#VALUE!`: 수식에서 잘못된 데이터 유형
     - `#NAME?`: 인식되지 않는 수식 이름

### 새 Excel 파일 생성

```python
# 수식과 서식을 위해 openpyxl 사용
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment

wb = Workbook()
sheet = wb.active

# 데이터 추가
sheet['A1'] = 'Hello'
sheet['B1'] = 'World'
sheet.append(['Row', 'of', 'data'])

# 수식 추가
sheet['B2'] = '=SUM(A1:A10)'

# 서식
sheet['A1'].font = Font(bold=True, color='FF0000')
sheet['A1'].fill = PatternFill('solid', start_color='FFFF00')
sheet['A1'].alignment = Alignment(horizontal='center')

# 열 너비
sheet.column_dimensions['A'].width = 20

wb.save('output.xlsx')
```

### 기존 Excel 파일 편집

```python
# openpyxl로 수식과 서식 유지
from openpyxl import load_workbook

# 기존 파일 로드
wb = load_workbook('existing.xlsx')
sheet = wb.active  # 또는 특정 시트용 wb['SheetName']

# 여러 시트 작업
for sheet_name in wb.sheetnames:
    sheet = wb[sheet_name]
    print(f"시트: {sheet_name}")

# 셀 수정
sheet['A1'] = 'New Value'
sheet.insert_rows(2)  # 위치 2에 행 삽입
sheet.delete_cols(3)  # 열 3 삭제

# 새 시트 추가
new_sheet = wb.create_sheet('NewSheet')
new_sheet['A1'] = 'Data'

wb.save('modified.xlsx')
```

## 수식 재계산

openpyxl로 생성하거나 수정한 Excel 파일은 수식을 문자열로 포함하지만 계산된 값은 없습니다. 제공된 `recalc.py` 스크립트를 사용하여 수식을 재계산하세요:

```bash
python recalc.py <excel_file> [timeout_seconds]
```

예시:
```bash
python recalc.py output.xlsx 30
```

스크립트 기능:
- 첫 실행 시 LibreOffice 매크로 자동 설정
- 모든 시트의 모든 수식 재계산
- 모든 셀에서 Excel 오류(#REF!, #DIV/0! 등) 스캔
- 상세한 오류 위치와 개수가 담긴 JSON 반환
- Linux와 macOS 모두에서 작동

## 수식 검증 체크리스트

수식이 올바르게 작동하는지 확인하기 위한 빠른 검사:

### 필수 검증
- [ ] **2-3개 샘플 참조 테스트**: 전체 모델 구축 전에 올바른 값을 가져오는지 확인
- [ ] **열 매핑**: Excel 열이 일치하는지 확인 (예: 열 64 = BL, BK가 아님)
- [ ] **행 오프셋**: Excel 행은 1부터 시작 (DataFrame 행 5 = Excel 행 6)

### 일반적인 함정
- [ ] **NaN 처리**: `pd.notna()`로 null 값 확인
- [ ] **맨 오른쪽 열**: FY 데이터는 종종 50+ 열에 있음
- [ ] **다중 일치**: 첫 번째 뿐만 아니라 모든 발생 검색
- [ ] **0으로 나누기**: 수식에서 `/` 사용 전에 분모 확인 (#DIV/0!)
- [ ] **잘못된 참조**: 모든 셀 참조가 의도한 셀을 가리키는지 확인 (#REF!)
- [ ] **시트 간 참조**: 시트 연결에 올바른 형식(Sheet1!A1) 사용

### 수식 테스트 전략
- [ ] **작게 시작**: 광범위하게 적용하기 전에 2-3개 셀에서 수식 테스트
- [ ] **종속성 확인**: 수식에서 참조하는 모든 셀이 존재하는지 확인
- [ ] **극단적 경우 테스트**: 0, 음수, 매우 큰 값 포함

### recalc.py 출력 해석
스크립트가 오류 세부 정보가 담긴 JSON을 반환합니다:
```json
{
  "status": "success",           // 또는 "errors_found"
  "total_errors": 0,              // 총 오류 수
  "total_formulas": 42,           // 파일 내 수식 수
  "error_summary": {              // 오류가 발견된 경우에만 존재
    "#REF!": {
      "count": 2,
      "locations": ["Sheet1!B5", "Sheet1!C10"]
    }
  }
}
```

## 모범 사례

### 라이브러리 선택
- **pandas**: 데이터 분석, 대량 작업, 간단한 데이터 내보내기에 최적
- **openpyxl**: 복잡한 서식, 수식, Excel 전용 기능에 최적

### openpyxl 작업
- 셀 인덱스는 1부터 시작 (row=1, column=1은 셀 A1을 참조)
- 계산된 값을 읽으려면 `data_only=True` 사용: `load_workbook('file.xlsx', data_only=True)`
- **주의**: `data_only=True`로 열고 저장하면 수식이 값으로 대체되어 영구적으로 손실됨
- 큰 파일: 읽기용 `read_only=True` 또는 쓰기용 `write_only=True` 사용
- 수식은 유지되지만 평가되지 않음 - recalc.py를 사용하여 값 업데이트

### pandas 작업
- 추론 문제를 피하려면 데이터 유형 지정: `pd.read_excel('file.xlsx', dtype={'id': str})`
- 큰 파일은 특정 열만 읽기: `pd.read_excel('file.xlsx', usecols=['A', 'C', 'E'])`
- 날짜 올바르게 처리: `pd.read_excel('file.xlsx', parse_dates=['date_column'])`

## 코드 스타일 가이드라인
**중요**: Excel 작업을 위한 Python 코드 생성 시:
- 불필요한 주석 없이 최소한의 간결한 Python 코드 작성
- 장황한 변수 이름과 중복 작업 피하기
- 불필요한 print 문 피하기

**Excel 파일 자체에 대해**:
- 복잡한 수식이나 중요한 가정이 있는 셀에 주석 추가
- 하드코딩된 값의 데이터 출처 문서화
- 주요 계산과 모델 섹션에 대한 메모 포함
