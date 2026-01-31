---
name: DOCX Processing
description: "Comprehensive Word document operations including reading, creating, editing, and tracked changes."
tags:
  - Word
  - Document
  - Office
  - Python
  - JavaScript
---

# DOCX Processing

Comprehensive Word document operations through multiple specialized workflows.

## Core Capabilities

| Operation | Tool/Library |
|-----------|--------------|
| Read text | pandoc, python-docx |
| Read structure | OOXML (raw XML) |
| Create new | docx-js (JavaScript) |
| Edit existing | python-docx, OOXML |
| Track changes | OOXML redlining |

## Decision Tree

1. **Simple text reading?** → Use pandoc or python-docx
2. **Need comments/formatting?** → Access raw OOXML
3. **Creating new document?** → Use docx-js
4. **Editing your own document?** → Basic OOXML editing
5. **Editing formal/others' docs?** → Redlining (required)

## Reading Documents

### Text Extraction
```python
from docx import Document

doc = Document("document.docx")
for para in doc.paragraphs:
    print(para.text)

# With pandoc (better layout)
# pandoc document.docx -t markdown -o output.md
```

### Access Raw XML
```python
import zipfile

with zipfile.ZipFile("document.docx", 'r') as zip_ref:
    # Main content
    content = zip_ref.read("word/document.xml")
    
    # Comments
    comments = zip_ref.read("word/comments.xml")
```

## Creating Documents

### Using docx-js (JavaScript)
```javascript
import { Document, Paragraph, TextRun, Packer } from "docx";

const doc = new Document({
  sections: [{
    children: [
      new Paragraph({
        children: [
          new TextRun({ text: "Hello ", bold: true }),
          new TextRun("World!")
        ]
      })
    ]
  }]
});

const buffer = await Packer.toBuffer(doc);
fs.writeFileSync("output.docx", buffer);
```

### Using python-docx
```python
from docx import Document
from docx.shared import Inches, Pt

doc = Document()
doc.add_heading("Title", level=1)
doc.add_paragraph("Body text here.")

# Add table
table = doc.add_table(rows=2, cols=2)
table.cell(0, 0).text = "Header 1"
table.cell(0, 1).text = "Header 2"

doc.save("output.docx")
```

## Editing Documents

### Basic Editing
```python
from docx import Document

doc = Document("existing.docx")

# Find and replace text
for para in doc.paragraphs:
    if "old text" in para.text:
        para.text = para.text.replace("old text", "new text")

doc.save("modified.docx")
```

### OOXML Editing
```python
import zipfile
from lxml import etree

# Unpack
with zipfile.ZipFile("document.docx", 'r') as zip_ref:
    zip_ref.extractall("unpacked")

# Edit XML
tree = etree.parse("unpacked/word/document.xml")
# ... make changes ...
tree.write("unpacked/word/document.xml")

# Repack
with zipfile.ZipFile("modified.docx", 'w') as zip_ref:
    for root, dirs, files in os.walk("unpacked"):
        for file in files:
            filepath = os.path.join(root, file)
            arcname = os.path.relpath(filepath, "unpacked")
            zip_ref.write(filepath, arcname)
```

## Tracked Changes (Redlining)

For formal documents, use tracked changes:

**Principles:**
- Minimal, precise edits only
- Mark only changed text
- Preserve original runs and RSIDs
- Organize into logical batches (3-10 related edits)

**Workflow:**
1. Plan changes in markdown
2. Convert to OOXML tracked changes format
3. Apply changes preserving document structure
4. Validate result

## Best Practices

- Always read documents before editing
- Preserve original formatting when possible
- Use appropriate tool for the task
- Test output in Microsoft Word
- Keep backups of original files
