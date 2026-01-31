---
name: PDF 처리
description: "텍스트 추출, 문서 생성, 병합, 분할, 폼 처리를 포함한 PDF 조작 툴킷."
tags:
  - PDF
  - 문서
  - Python
  - 자동화
---

# PDF 처리

Python 라이브러리와 커맨드라인 도구를 사용한 종합적인 PDF 조작 툴킷.

## Python 라이브러리

### pypdf - 조작

```python
from pypdf import PdfReader, PdfWriter

# PDF 읽기
reader = PdfReader("document.pdf")
print(f"페이지 수: {len(reader.pages)}")

# 텍스트 추출
for page in reader.pages:
    print(page.extract_text())

# PDF 병합
writer = PdfWriter()
for pdf in ["file1.pdf", "file2.pdf"]:
    reader = PdfReader(pdf)
    for page in reader.pages:
        writer.add_page(page)
writer.write("merged.pdf")

# PDF 분할
reader = PdfReader("document.pdf")
for i, page in enumerate(reader.pages):
    writer = PdfWriter()
    writer.add_page(page)
    writer.write(f"page_{i+1}.pdf")

# 페이지 회전
writer = PdfWriter()
reader = PdfReader("document.pdf")
page = reader.pages[0]
page.rotate(90)
writer.add_page(page)
writer.write("rotated.pdf")
```

### pdfplumber - 추출

```python
import pdfplumber

# 레이아웃 유지하며 텍스트 추출
with pdfplumber.open("document.pdf") as pdf:
    for page in pdf.pages:
        text = page.extract_text()
        print(text)

# 테이블 추출
with pdfplumber.open("document.pdf") as pdf:
    page = pdf.pages[0]
    tables = page.extract_tables()
    for table in tables:
        for row in table:
            print(row)
```

### reportlab - 생성

```python
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

# 간단한 PDF
c = canvas.Canvas("output.pdf", pagesize=letter)
c.drawString(100, 750, "안녕하세요!")
c.save()

# 스타일 적용
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph

doc = SimpleDocTemplate("styled.pdf", pagesize=letter)
styles = getSampleStyleSheet()
story = [
    Paragraph("제목", styles['Heading1']),
    Paragraph("본문 텍스트입니다.", styles['Normal'])
]
doc.build(story)
```

## 커맨드라인 도구

### 텍스트 추출
```bash
# poppler-utils 사용
pdftotext document.pdf output.txt
pdftotext -layout document.pdf output.txt  # 레이아웃 유지
```

### 조작
```bash
# qpdf 사용
qpdf --empty --pages file1.pdf file2.pdf -- merged.pdf
qpdf document.pdf --pages . 1-5 -- first5.pdf
qpdf --decrypt encrypted.pdf decrypted.pdf
```

## 고급 기법

### 스캔 PDF OCR
```python
import pytesseract
from pdf2image import convert_from_path

# PDF를 이미지로 변환
images = convert_from_path("scanned.pdf")

# 각 페이지 OCR
for i, image in enumerate(images):
    text = pytesseract.image_to_string(image, lang='kor')
    print(f"페이지 {i+1}:\n{text}")
```

### 워터마크 추가
```python
from pypdf import PdfReader, PdfWriter

watermark = PdfReader("watermark.pdf").pages[0]
reader = PdfReader("document.pdf")
writer = PdfWriter()

for page in reader.pages:
    page.merge_page(watermark)
    writer.add_page(page)

writer.write("watermarked.pdf")
```

### 비밀번호 보호
```python
from pypdf import PdfWriter

writer = PdfWriter()
writer.append("document.pdf")
writer.encrypt("user_password", "owner_password")
writer.write("protected.pdf")
```

## 빠른 참조

| 작업 | 도구 |
|------|------|
| 텍스트 추출 | pdfplumber, pypdf |
| 테이블 추출 | pdfplumber |
| 병합/분할 | pypdf, qpdf |
| PDF 생성 | reportlab |
| OCR | pytesseract + pdf2image |
| 암호화 | pypdf |
| 폼 | pypdf, pdftk |
