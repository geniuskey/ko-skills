---
name: Frontend Design
description: "Create distinctive, production-grade frontend interfaces with high design quality, avoiding generic aesthetics."
tags:
  - Frontend
  - Design
  - UI/UX
  - CSS
  - React
---

# Frontend Design

Create distinctive, production-grade frontend interfaces avoiding generic aesthetics. Applies to web components, pages, artifacts, posters, and applications.

## Design Philosophy

### Understanding Context
Before designing, understand:
- **Purpose**: What is this interface trying to achieve?
- **Tone**: Playful, serious, professional, artistic?
- **Constraints**: Technical limitations, brand guidelines, accessibility needs
- **Differentiation**: What makes this unique from competitors?

### Choosing an Aesthetic Direction
Select an "extreme" aesthetic direction and execute with intentionality:
- Brutalist
- Art Deco
- Soft Pastels
- Dark Mode Elegance
- Retro/Vintage
- Minimalist Japanese
- Maximalist Decorative

## Core Design Principles

### Typography
"Choose fonts that are beautiful, unique, and interesting."

**Avoid:**
- Generic fonts like Arial, Inter, Roboto
- Single font families for everything
- Default system fonts without intention

**Do:**
- Select distinctive, characterful typefaces
- Pair fonts thoughtfully (display + body)
- Use variable fonts for flexibility
- Consider font loading performance

### Color & Theme
Commit to cohesive aesthetics using CSS variables.

```css
:root {
  --color-primary: #2d3436;
  --color-accent: #e84393;
  --color-background: #ffeaa7;
  --color-text: #2d3436;
}
```

**Principles:**
- Dominant colors with sharp accents outperform timid palettes
- Create contrast that guides the eye
- Use color to establish hierarchy
- Test for accessibility (WCAG contrast ratios)

### Motion & Animation
Employ CSS animations and libraries like Motion for React.

**High-Impact Moments:**
- Staggered page reveals
- Micro-interactions on hover/focus
- Loading state transitions
- Scroll-triggered animations

**Avoid:**
- Scattered interactions without purpose
- Animations that delay user tasks
- Motion that causes accessibility issues

### Spatial Composition
Use asymmetry, overlap, diagonal flow, and grid-breaking elements.

**Techniques:**
- Overlapping elements create depth
- Diagonal lines suggest movement
- Asymmetry creates visual interest
- Breaking the grid draws attention

### Visual Details
Create atmosphere through:
- Gradients (subtle or bold)
- Textures and patterns
- Shadows and depth
- Decorative elements

## Critical Warnings

**Avoid "Generic AI-Generated Aesthetics":**
- Overused gradient combinations
- Generic stock imagery
- Clichéd color schemes (blue/purple gradients)
- Cookie-cutter layouts
- Placeholder-like content

**Match Complexity to Vision:**
- Maximalist designs need elaborate code
- Minimalist designs require restraint and precision
- Every element should justify its existence

## Implementation Tips

### CSS Best Practices
```css
/* Use custom properties for theming */
.card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

/* Create reusable animation classes */
.fade-in {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
```

### Component Structure
```jsx
// Compose design tokens into components
function Button({ variant = 'primary', children }) {
  return (
    <button className={`btn btn-${variant}`}>
      {children}
    </button>
  );
}
```

## Quality Checklist

- [ ] Unique visual identity (not generic)
- [ ] Consistent color system
- [ ] Thoughtful typography pairing
- [ ] Purposeful animations
- [ ] Responsive across devices
- [ ] Accessible (contrast, focus states)
- [ ] Performance optimized
