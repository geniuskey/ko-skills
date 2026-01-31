---
name: PowerPoint Processing
description: "Create, edit, and analyze PowerPoint presentations with professional design and formatting."
tags:
  - PowerPoint
  - Presentation
  - Office
  - Design
  - Python
---

# PowerPoint Processing

Create, edit, and analyze PowerPoint presentations (.pptx files).

## Capabilities

| Operation | Approach |
|-----------|----------|
| Read text | Markdown conversion |
| Read structure | Raw OOXML |
| Create from scratch | HTML-to-PowerPoint |
| Use template | Slide manipulation |
| Edit existing | OOXML editing |

## Creating Presentations

### From Scratch (HTML-to-PowerPoint)

1. Create HTML slides with proper dimensions
2. Convert to PowerPoint with JavaScript
3. Validate layouts with thumbnail grids

```html
<div class="slide" style="width: 1280px; height: 720px;">
  <h1>Title Slide</h1>
  <p>Subtitle here</p>
</div>
```

### Using python-pptx

```python
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN

prs = Presentation()

# Title slide
slide_layout = prs.slide_layouts[0]
slide = prs.slides.add_slide(slide_layout)
title = slide.shapes.title
subtitle = slide.placeholders[1]

title.text = "Presentation Title"
subtitle.text = "Your Name"

# Content slide
slide_layout = prs.slide_layouts[1]
slide = prs.slides.add_slide(slide_layout)
title = slide.shapes.title
body = slide.placeholders[1]

title.text = "Key Points"
tf = body.text_frame
tf.text = "First point"
p = tf.add_paragraph()
p.text = "Second point"
p.level = 1

prs.save("presentation.pptx")
```

## Template-Based Workflow

### 1. Analyze Template
```python
prs = Presentation("template.pptx")

# List available layouts
for i, layout in enumerate(prs.slide_layouts):
    print(f"{i}: {layout.name}")
```

### 2. Create Inventory
Map available layouts to content needs.

### 3. Duplicate and Arrange
```python
# Duplicate slide
slide_to_copy = prs.slides[0]
# Use slide manipulation utilities
```

### 4. Replace Content
```python
for shape in slide.shapes:
    if shape.has_text_frame:
        for paragraph in shape.text_frame.paragraphs:
            for run in paragraph.runs:
                if "{{title}}" in run.text:
                    run.text = run.text.replace("{{title}}", "Actual Title")
```

## Design Requirements

### Before Coding
1. Analyze content structure
2. Choose design approach
3. Explain rationale

### Visual Standards
- **Fonts**: Web-safe fonts (Arial, Calibri, Georgia)
- **Contrast**: Strong contrast for readability
- **Hierarchy**: Clear visual hierarchy
- **Consistency**: Same style across all slides

### Layout Guidelines
```python
# Standard dimensions
SLIDE_WIDTH = Inches(13.333)  # 16:9
SLIDE_HEIGHT = Inches(7.5)

# Safe margins
MARGIN = Inches(0.5)

# Font sizes
TITLE_SIZE = Pt(44)
BODY_SIZE = Pt(24)
CAPTION_SIZE = Pt(14)
```

## Adding Charts

```python
from pptx.chart.data import CategoryChartData
from pptx.enum.chart import XL_CHART_TYPE

chart_data = CategoryChartData()
chart_data.categories = ['Q1', 'Q2', 'Q3', 'Q4']
chart_data.add_series('Sales', (19.2, 21.4, 16.7, 28.0))

x, y, cx, cy = Inches(2), Inches(2), Inches(6), Inches(4.5)
chart = slide.shapes.add_chart(
    XL_CHART_TYPE.COLUMN_CLUSTERED, x, y, cx, cy, chart_data
).chart
```

## Adding Images

```python
# Add image
img_path = 'image.png'
left = Inches(1)
top = Inches(2)
slide.shapes.add_picture(img_path, left, top, width=Inches(4))
```

## Best Practices

- [ ] Consistent design language
- [ ] Clear visual hierarchy
- [ ] Readable font sizes
- [ ] High-quality images
- [ ] Proper aspect ratios
- [ ] Test in PowerPoint
