---
name: Algorithmic Art
description: "Create generative art using p5.js with seeded randomness and interactive parameter exploration."
tags:
  - Art
  - Generative
  - p5.js
  - Creative
  - JavaScript
---

# Algorithmic Art Creation

Create generative art using p5.js with seeded randomness and interactive parameter exploration.

## Core Process

### Phase 1: Algorithmic Philosophy
Develop a computational aesthetic manifesto (4-6 paragraphs):

- How mathematical processes express artistic vision
- Role of noise fields and particle systems
- Emergent behavior and patterns
- Balance between control and chaos

### Phase 2: Conceptual Deduction
Identify subtle thematic references:

- Weave into the algorithm itself
- Create depth for informed audiences
- Don't announce explicitly

### Phase 3: p5.js Implementation
Build a self-contained HTML artifact:

- Use seeded randomness for reproducibility
- Design meaningful parameters
- Balance complexity with clarity

## Key Requirements

### Philosophy Characteristics
- Emphasize "meticulously crafted" algorithms
- Stress computational expertise
- Specify direction while leaving interpretive space
- Focus on process and emergence

### Implementation Standards
```javascript
// Always use seeded randomness
function setup() {
  randomSeed(seed);
  noiseSeed(seed);
}

// Parameters emerge from philosophy
let params = {
  complexity: 0.5,
  colorVariation: 0.3,
  flowStrength: 0.8
};
```

### Single HTML Artifact
```html
<!DOCTYPE html>
<html>
<head>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.0/p5.min.js"></script>
</head>
<body>
  <script>
    let seed = 12345;
    
    function setup() {
      createCanvas(800, 800);
      randomSeed(seed);
      noiseSeed(seed);
    }
    
    function draw() {
      // Your generative algorithm
    }
  </script>
</body>
</html>
```

## Common Techniques

### Noise Fields
```javascript
function flowField() {
  for (let x = 0; x < width; x += 10) {
    for (let y = 0; y < height; y += 10) {
      let angle = noise(x * 0.01, y * 0.01) * TWO_PI;
      let v = p5.Vector.fromAngle(angle);
      // Draw based on vector
    }
  }
}
```

### Particle Systems
```javascript
class Particle {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.vel = createVector(0, 0);
    this.acc = createVector(0, 0);
  }
  
  update() {
    this.vel.add(this.acc);
    this.pos.add(this.vel);
    this.acc.mult(0);
  }
  
  applyForce(force) {
    this.acc.add(force);
  }
}
```

### Recursive Patterns
```javascript
function fractalTree(x, y, len, angle, depth) {
  if (depth <= 0) return;
  
  let x2 = x + cos(angle) * len;
  let y2 = y + sin(angle) * len;
  line(x, y, x2, y2);
  
  fractalTree(x2, y2, len * 0.7, angle - PI/6, depth - 1);
  fractalTree(x2, y2, len * 0.7, angle + PI/6, depth - 1);
}
```

## UI Elements

### Standard Controls
- Seed navigation (prev/next/random/jump)
- Regenerate button
- Reset button
- Download button

### Parameter Sliders
```javascript
function setupUI() {
  let slider = createSlider(0, 1, 0.5, 0.01);
  slider.position(10, height + 10);
  slider.input(() => {
    params.complexity = slider.value();
    regenerate();
  });
}
```

## Quality Guidelines

- Original algorithms feeling mathematically purposeful
- Organically emergent results
- Clear visual impact
- Reproducible with seeds
- Interactive exploration enabled
