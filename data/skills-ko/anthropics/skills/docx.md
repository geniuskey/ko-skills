---
name: DOCX 문서 처리
description: "읽기, 생성, 편집, 변경 추적을 포함한 종합적인 Word 문서 작업."
tags:
  - Word
  - 문서
  - Office
  - Python
  - JavaScript
---

# DOCX 문서 처리

여러 전문 워크플로우를 통한 종합적인 Word 문서 작업.

## 핵심 기능

| 작업 | 도구/라이브러리 |
|-----------|--------------|
| 텍스트 읽기 | pandoc, python-docx |
| 구조 읽기 | OOXML (원시 XML) |
| 새로 생성 | docx-js (JavaScript) |
| 기존 편집 | python-docx, OOXML |
| 변경 추적 | OOXML 리드라이닝 |

## 결정 트리

1. **간단한 텍스트 읽기?** → pandoc 또는 python-docx 사용
2. **주석/서식 필요?** → 원시 OOXML 접근
3. **새 문서 생성?** → docx-js 사용
4. **내 문서 편집?** → 기본 OOXML 편집
5. **공식/타인 문서 편집?** → 리드라이닝 (필수)

## 문서 읽기

### 텍스트 추출
```python
from docx import Document

doc = Document("document.docx")
for para in doc.paragraphs:
    print(para.text)

# pandoc 사용 (더 나은 레이아웃)
# pandoc document.docx -t markdown -o output.md
```

### 원시 XML 접근
```python
import zipfile

with zipfile.ZipFile("document.docx", 'r') as zip_ref:
    # 메인 콘텐츠
    content = zip_ref.read("word/document.xml")
    
    # 주석
    comments = zip_ref.read("word/comments.xml")
```

## 문서 생성

### docx-js 사용 (JavaScript)
```javascript
import { Document, Paragraph, TextRun, Packer } from "docx";

const doc = new Document({
  sections: [{
    children: [
      new Paragraph({
        children: [
          new TextRun({ text: "안녕 ", bold: true }),
          new TextRun("세계!")
        ]
      })
    ]
  }]
});

const buffer = await Packer.toBuffer(doc);
fs.writeFileSync("output.docx", buffer);
```

### python-docx 사용
```python
from docx import Document
from docx.shared import Inches, Pt

doc = Document()
doc.add_heading("제목", level=1)
doc.add_paragraph("본문 텍스트입니다.")

# 테이블 추가
table = doc.add_table(rows=2, cols=2)
table.cell(0, 0).text = "헤더 1"
table.cell(0, 1).text = "헤더 2"

doc.save("output.docx")
```

## 문서 편집

### 기본 편집
```python
from docx import Document

doc = Document("existing.docx")

# 텍스트 찾기 및 바꾸기
for para in doc.paragraphs:
    if "이전 텍스트" in para.text:
        para.text = para.text.replace("이전 텍스트", "새 텍스트")

doc.save("modified.docx")
```

### OOXML 편집
```python
import zipfile
from lxml import etree

# 압축 해제
with zipfile.ZipFile("document.docx", 'r') as zip_ref:
    zip_ref.extractall("unpacked")

# XML 편집
tree = etree.parse("unpacked/word/document.xml")
# ... 변경 사항 적용 ...
tree.write("unpacked/word/document.xml")

# 다시 압축
with zipfile.ZipFile("modified.docx", 'w') as zip_ref:
    for root, dirs, files in os.walk("unpacked"):
        for file in files:
            filepath = os.path.join(root, file)
            arcname = os.path.relpath(filepath, "unpacked")
            zip_ref.write(filepath, arcname)
```

## 변경 추적 (리드라이닝)

공식 문서의 경우 변경 추적 사용:

**원칙:**
- 최소한의 정밀한 편집만
- 변경된 텍스트만 표시
- 원본 런과 RSID 보존
- 논리적 배치로 구성 (3-10개 관련 편집)

**워크플로우:**
1. 마크다운으로 변경 계획
2. OOXML 변경 추적 형식으로 변환
3. 문서 구조 유지하며 변경 적용
4. 결과 검증

## 모범 사례

- 편집 전 항상 문서 읽기
- 가능하면 원본 서식 유지
- 작업에 적합한 도구 사용
- Microsoft Word에서 출력 테스트
- 원본 파일 백업 유지
