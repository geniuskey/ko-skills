---
name: Obsidian Markdown
description: "Create and edit Obsidian Flavored Markdown with wikilinks, embeds, callouts, properties, and Obsidian-specific syntax."
tags:
  - Obsidian
  - Markdown
  - Note-taking
---

# Obsidian Flavored Markdown

Create and edit valid Obsidian Flavored Markdown with all Obsidian-specific syntax extensions.

## Markdown Flavors Used

- CommonMark
- GitHub Flavored Markdown
- LaTeX for math
- Obsidian-specific extensions

## Basic Formatting

### Headings

```md
# Heading 1
## Heading 2
### Heading 3
```

### Text Formatting

| Style | Syntax | Example |
|-------|--------|---------|
| Bold | `**text**` | **Bold** |
| Italic | `*text*` | *Italic* |
| Strikethrough | `~~text~~` | ~~Striked~~ |
| Highlight | `==text==` | ==Highlighted== |
| Inline code | `` `code` `` | `code` |

## Obsidian-Specific Syntax

### Wikilinks

```md
[[Note Name]]
[[Note Name|Display Text]]
[[Note Name#Heading]]
[[Note Name#^block-id]]
```

### Embeds

```md
![[Note Name]]
![[Image.png]]
![[Image.png|300]]
![[audio.mp3]]
![[video.mp4]]
```

### Callouts

```md
> [!note]
> This is a note callout.

> [!warning]
> This is a warning.

> [!tip]
> This is a tip.

> [!info]- Collapsed by default
> This callout is collapsed.
```

Available types: note, abstract, info, tip, success, question, warning, failure, danger, bug, example, quote

### Properties (YAML Frontmatter)

```md
---
title: My Note
tags:
  - tag1
  - tag2
date: 2024-01-15
aliases:
  - Alias 1
cssclasses:
  - custom-class
---
```

### Tags

```md
#tag
#nested/tag
```

### Block References

```md
This is a paragraph. ^block-id

[[Note#^block-id]]
```

### Math (LaTeX)

```md
Inline: $E = mc^2$

Block:
$$
\sum_{i=1}^{n} x_i = x_1 + x_2 + ... + x_n
$$
```

### Mermaid Diagrams

```md
​```mermaid
graph TD
    A --> B
    B --> C
​```
```

## Links

### External Links

```md
[Link Text](https://example.com)
<https://example.com>
```

### Internal Links (Wikilinks preferred)

```md
[[Note]]           # Wikilink
[Note](Note.md)    # Markdown link
```
