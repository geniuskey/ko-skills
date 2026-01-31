---
name: 알고리즘 아트
description: "시드 랜덤과 인터랙티브 파라미터 탐색을 통해 p5.js로 제너레이티브 아트 제작."
tags:
  - 아트
  - 제너레이티브
  - p5.js
  - 크리에이티브
  - JavaScript
---

# 알고리즘 아트 제작

시드 랜덤과 인터랙티브 파라미터 탐색을 통해 p5.js로 제너레이티브 아트를 제작합니다.

## 핵심 프로세스

### 1단계: 알고리즘 철학
컴퓨테이셔널 미학 선언문 개발 (4-6 문단):

- 수학적 프로세스가 예술적 비전을 표현하는 방법
- 노이즈 필드와 파티클 시스템의 역할
- 창발적 행동과 패턴
- 제어와 혼돈 사이의 균형

### 2단계: 개념적 추론
미묘한 주제적 참조 식별:

- 알고리즘 자체에 엮기
- 식견 있는 청중을 위한 깊이 생성
- 명시적으로 발표하지 않기

### 3단계: p5.js 구현
자체 포함 HTML 아티팩트 구축:

- 재현성을 위한 시드 랜덤 사용
- 의미 있는 파라미터 설계
- 복잡성과 명확성 균형

## 핵심 요구사항

### 철학 특성
- "세심하게 제작된" 알고리즘 강조
- 컴퓨테이셔널 전문성 강조
- 해석적 공간을 남기면서 방향 지정
- 프로세스와 창발에 집중

### 구현 표준
```javascript
// 항상 시드 랜덤 사용
function setup() {
  randomSeed(seed);
  noiseSeed(seed);
}

// 철학에서 나온 파라미터
let params = {
  complexity: 0.5,
  colorVariation: 0.3,
  flowStrength: 0.8
};
```

### 단일 HTML 아티팩트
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
      // 제너레이티브 알고리즘
    }
  </script>
</body>
</html>
```

## 일반적인 기법

### 노이즈 필드
```javascript
function flowField() {
  for (let x = 0; x < width; x += 10) {
    for (let y = 0; y < height; y += 10) {
      let angle = noise(x * 0.01, y * 0.01) * TWO_PI;
      let v = p5.Vector.fromAngle(angle);
      // 벡터 기반 드로잉
    }
  }
}
```

### 파티클 시스템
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

### 재귀 패턴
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

## UI 요소

### 표준 컨트롤
- 시드 네비게이션 (이전/다음/랜덤/점프)
- 재생성 버튼
- 리셋 버튼
- 다운로드 버튼

### 파라미터 슬라이더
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

## 품질 가이드라인

- 수학적으로 목적 있는 오리지널 알고리즘
- 유기적으로 창발하는 결과
- 명확한 시각적 임팩트
- 시드로 재현 가능
- 인터랙티브 탐색 가능
