---
name: PowerPoint 프레젠테이션 처리
description: "전문적인 디자인과 서식으로 PowerPoint 프레젠테이션 생성, 편집, 분석."
tags:
  - PowerPoint
  - 프레젠테이션
  - Office
  - 디자인
  - Python
---

# PowerPoint 프레젠테이션 처리

PowerPoint 프레젠테이션(.pptx) 파일 생성, 편집, 분석.

## 기능

| 작업 | 접근법 |
|-----------|----------|
| 텍스트 읽기 | 마크다운 변환 |
| 구조 읽기 | 원시 OOXML |
| 처음부터 생성 | HTML-to-PowerPoint |
| 템플릿 사용 | 슬라이드 조작 |
| 기존 편집 | OOXML 편집 |

## 프레젠테이션 생성

### 처음부터 (HTML-to-PowerPoint)

1. 적절한 크기로 HTML 슬라이드 생성
2. JavaScript로 PowerPoint 변환
3. 썸네일 그리드로 레이아웃 검증

```html
<div class="slide" style="width: 1280px; height: 720px;">
  <h1>제목 슬라이드</h1>
  <p>부제목</p>
</div>
```

### python-pptx 사용

```python
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN

prs = Presentation()

# 제목 슬라이드
slide_layout = prs.slide_layouts[0]
slide = prs.slides.add_slide(slide_layout)
title = slide.shapes.title
subtitle = slide.placeholders[1]

title.text = "프레젠테이션 제목"
subtitle.text = "발표자 이름"

# 내용 슬라이드
slide_layout = prs.slide_layouts[1]
slide = prs.slides.add_slide(slide_layout)
title = slide.shapes.title
body = slide.placeholders[1]

title.text = "핵심 포인트"
tf = body.text_frame
tf.text = "첫 번째 포인트"
p = tf.add_paragraph()
p.text = "두 번째 포인트"
p.level = 1

prs.save("presentation.pptx")
```

## 템플릿 기반 워크플로우

### 1. 템플릿 분석
```python
prs = Presentation("template.pptx")

# 사용 가능한 레이아웃 목록
for i, layout in enumerate(prs.slide_layouts):
    print(f"{i}: {layout.name}")
```

### 2. 인벤토리 생성
사용 가능한 레이아웃을 콘텐츠 요구에 매핑.

### 3. 복제 및 배열
```python
# 슬라이드 복제
slide_to_copy = prs.slides[0]
# 슬라이드 조작 유틸리티 사용
```

### 4. 콘텐츠 교체
```python
for shape in slide.shapes:
    if shape.has_text_frame:
        for paragraph in shape.text_frame.paragraphs:
            for run in paragraph.runs:
                if "{{title}}" in run.text:
                    run.text = run.text.replace("{{title}}", "실제 제목")
```

## 디자인 요구사항

### 코딩 전
1. 콘텐츠 구조 분석
2. 디자인 접근법 선택
3. 근거 설명

### 시각적 표준
- **폰트**: 웹 안전 폰트 (Arial, Calibri, 맑은 고딕)
- **대비**: 가독성을 위한 강한 대비
- **계층**: 명확한 시각적 계층
- **일관성**: 모든 슬라이드에서 동일한 스타일

### 레이아웃 가이드라인
```python
# 표준 크기
SLIDE_WIDTH = Inches(13.333)  # 16:9
SLIDE_HEIGHT = Inches(7.5)

# 안전 여백
MARGIN = Inches(0.5)

# 폰트 크기
TITLE_SIZE = Pt(44)
BODY_SIZE = Pt(24)
CAPTION_SIZE = Pt(14)
```

## 차트 추가

```python
from pptx.chart.data import CategoryChartData
from pptx.enum.chart import XL_CHART_TYPE

chart_data = CategoryChartData()
chart_data.categories = ['1분기', '2분기', '3분기', '4분기']
chart_data.add_series('매출', (19.2, 21.4, 16.7, 28.0))

x, y, cx, cy = Inches(2), Inches(2), Inches(6), Inches(4.5)
chart = slide.shapes.add_chart(
    XL_CHART_TYPE.COLUMN_CLUSTERED, x, y, cx, cy, chart_data
).chart
```

## 이미지 추가

```python
# 이미지 추가
img_path = 'image.png'
left = Inches(1)
top = Inches(2)
slide.shapes.add_picture(img_path, left, top, width=Inches(4))
```

## 모범 사례

- [ ] 일관된 디자인 언어
- [ ] 명확한 시각적 계층
- [ ] 읽기 쉬운 폰트 크기
- [ ] 고품질 이미지
- [ ] 적절한 종횡비
- [ ] PowerPoint에서 테스트
