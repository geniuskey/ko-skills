---
name: Excel Spreadsheet Processing
description: "Create and analyze Excel spreadsheets with formulas, charts, formatting, and data analysis."
tags:
  - Excel
  - Spreadsheet
  - Data
  - Python
  - Office
---

# Excel Spreadsheet Processing

Create and analyze Excel spreadsheets with formulas, formatting, and data analysis.

## Core Requirements

### Always Use Formulas
"Always use Excel formulas instead of calculating values in Python and hardcoding them."

```python
# Good - use Excel formula
ws['C1'] = '=A1+B1'

# Bad - hardcoded value
ws['C1'] = 10 + 20
```

### Zero Formula Errors
Every deliverable must have zero formula errors:
- `#REF!` - Invalid reference
- `#DIV/0!` - Division by zero
- `#VALUE!` - Wrong value type
- `#N/A` - Value not available
- `#NAME?` - Unrecognized formula name

## Python Libraries

### openpyxl - Full Featured
```python
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Font, Alignment, PatternFill
from openpyxl.utils import get_column_letter

# Create workbook
wb = Workbook()
ws = wb.active

# Add data with formulas
ws['A1'] = 'Revenue'
ws['B1'] = 1000
ws['A2'] = 'Expenses'
ws['B2'] = 600
ws['A3'] = 'Profit'
ws['B3'] = '=B1-B2'

# Formatting
ws['A1'].font = Font(bold=True)
ws['B3'].font = Font(color='00FF00')

wb.save('report.xlsx')
```

### pandas - Data Analysis
```python
import pandas as pd

# Read Excel
df = pd.read_excel('data.xlsx', sheet_name='Sheet1')

# Analyze
summary = df.groupby('Category').agg({
    'Amount': ['sum', 'mean', 'count']
})

# Write with formatting
with pd.ExcelWriter('output.xlsx', engine='openpyxl') as writer:
    df.to_excel(writer, sheet_name='Data')
    summary.to_excel(writer, sheet_name='Summary')
```

## Financial Model Color Coding

| Color | Meaning |
|-------|---------|
| Blue text | User-changeable inputs |
| Black text | Formulas and calculations |
| Green text | Internal worksheet links |
| Red text | External file references |
| Yellow fill | Key assumptions |

```python
from openpyxl.styles import Font, PatternFill

# Input cell (blue)
ws['A1'].font = Font(color='0000FF')

# Formula cell (black)
ws['B1'].font = Font(color='000000')

# Key assumption (yellow)
ws['C1'].fill = PatternFill(start_color='FFFF00', fill_type='solid')
```

## Number Formatting

```python
# Currency
ws['A1'].number_format = '$#,##0.00'

# Percentage
ws['B1'].number_format = '0.0%'

# Negative in parentheses
ws['C1'].number_format = '#,##0;(#,##0)'

# Date
ws['D1'].number_format = 'YYYY-MM-DD'

# Year as text
ws['E1'] = '2024'
```

## Common Formulas

```excel
=SUM(A1:A10)           # Sum range
=AVERAGE(A1:A10)       # Average
=VLOOKUP(A1,B:C,2,0)   # Vertical lookup
=IF(A1>0,"Yes","No")   # Conditional
=SUMIF(A:A,"*",B:B)    # Conditional sum
=INDEX(B:B,MATCH(A1,A:A,0))  # Index match
```

## Charts

```python
from openpyxl.chart import BarChart, Reference

chart = BarChart()
data = Reference(ws, min_col=2, min_row=1, max_row=5)
cats = Reference(ws, min_col=1, min_row=2, max_row=5)
chart.add_data(data, titles_from_data=True)
chart.set_categories(cats)
chart.title = "Sales by Region"

ws.add_chart(chart, "D1")
```

## Source Documentation

Hardcoded values require documentation:
```
Source: [System/Document], [Date], [Reference], [URL]
```

Example:
```python
# Tax rate from IRS Publication 15, 2024, Table 1
ws['A1'] = 0.22  # Comment: Source: IRS Pub 15, 2024-01-01
```

## Best Practices

- [ ] Use formulas, not hardcoded calculations
- [ ] Zero formula errors
- [ ] Consistent number formatting
- [ ] Document all hardcoded values
- [ ] Color code inputs vs calculations
- [ ] Test in Microsoft Excel
