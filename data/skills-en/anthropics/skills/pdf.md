---
name: PDF Processing
description: "Toolkit for PDF manipulation including text extraction, document creation, merging, splitting, and form handling."
tags:
  - PDF
  - Document
  - Python
  - Automation
---

# PDF Processing

Comprehensive toolkit for PDF manipulation using Python libraries and command-line tools.

## Python Libraries

### pypdf - Manipulation

```python
from pypdf import PdfReader, PdfWriter

# Read PDF
reader = PdfReader("document.pdf")
print(f"Pages: {len(reader.pages)}")

# Extract text
for page in reader.pages:
    print(page.extract_text())

# Merge PDFs
writer = PdfWriter()
for pdf in ["file1.pdf", "file2.pdf"]:
    reader = PdfReader(pdf)
    for page in reader.pages:
        writer.add_page(page)
writer.write("merged.pdf")

# Split PDF
reader = PdfReader("document.pdf")
for i, page in enumerate(reader.pages):
    writer = PdfWriter()
    writer.add_page(page)
    writer.write(f"page_{i+1}.pdf")

# Rotate page
writer = PdfWriter()
reader = PdfReader("document.pdf")
page = reader.pages[0]
page.rotate(90)
writer.add_page(page)
writer.write("rotated.pdf")
```

### pdfplumber - Extraction

```python
import pdfplumber

# Extract text with layout
with pdfplumber.open("document.pdf") as pdf:
    for page in pdf.pages:
        text = page.extract_text()
        print(text)

# Extract tables
with pdfplumber.open("document.pdf") as pdf:
    page = pdf.pages[0]
    tables = page.extract_tables()
    for table in tables:
        for row in table:
            print(row)
```

### reportlab - Creation

```python
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

# Simple PDF
c = canvas.Canvas("output.pdf", pagesize=letter)
c.drawString(100, 750, "Hello, World!")
c.save()

# With styling
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph

doc = SimpleDocTemplate("styled.pdf", pagesize=letter)
styles = getSampleStyleSheet()
story = [
    Paragraph("Title", styles['Heading1']),
    Paragraph("Body text here.", styles['Normal'])
]
doc.build(story)
```

## Command-Line Tools

### Text Extraction
```bash
# Using poppler-utils
pdftotext document.pdf output.txt
pdftotext -layout document.pdf output.txt  # Preserve layout
```

### Manipulation
```bash
# Using qpdf
qpdf --empty --pages file1.pdf file2.pdf -- merged.pdf
qpdf document.pdf --pages . 1-5 -- first5.pdf
qpdf --decrypt encrypted.pdf decrypted.pdf
```

## Advanced Techniques

### OCR for Scanned PDFs
```python
import pytesseract
from pdf2image import convert_from_path

# Convert PDF to images
images = convert_from_path("scanned.pdf")

# OCR each page
for i, image in enumerate(images):
    text = pytesseract.image_to_string(image)
    print(f"Page {i+1}:\n{text}")
```

### Add Watermark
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

### Password Protection
```python
from pypdf import PdfWriter

writer = PdfWriter()
writer.append("document.pdf")
writer.encrypt("user_password", "owner_password")
writer.write("protected.pdf")
```

## Quick Reference

| Task | Tool |
|------|------|
| Extract text | pdfplumber, pypdf |
| Extract tables | pdfplumber |
| Merge/Split | pypdf, qpdf |
| Create PDF | reportlab |
| OCR | pytesseract + pdf2image |
| Encrypt | pypdf |
| Forms | pypdf, pdftk |
