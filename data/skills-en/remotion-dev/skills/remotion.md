---
name: Remotion Best Practices
description: "Comprehensive guide for creating videos in React with Remotion. Includes 32 rules covering animations, timing, media handling, captions, 3D, and more."
tags:
  - Remotion
  - Video
  - React
  - Animation
---

# Remotion Best Practices

Domain-specific knowledge for creating videos programmatically using React with Remotion.

## Table of Contents

1. [Animation Basics](#animation-basics)
2. [Timing and Interpolation](#timing-and-interpolation)
3. [Using Videos](#using-videos)
4. [Using Audio](#using-audio)
5. [Images and Assets](#images-and-assets)
6. [Sequencing](#sequencing)
7. [Trimming](#trimming)
8. [Compositions](#compositions)
9. [Fonts](#fonts)
10. [Subtitles and Captions](#subtitles-and-captions)
11. [Text Animations](#text-animations)
12. [Transitions](#transitions)
13. [GIFs](#gifs)
14. [Lottie Animations](#lottie-animations)
15. [Charts and Data Visualization](#charts-and-data-visualization)
16. [3D Content](#3d-content)
17. [Maps](#maps)
18. [Measuring DOM Nodes](#measuring-dom-nodes)
19. [Measuring Text](#measuring-text)
20. [Transparent Videos](#transparent-videos)
21. [Parameterization](#parameterization)
22. [Dynamic Metadata](#dynamic-metadata)

---

## Animation Basics

All animations MUST be driven by the `useCurrentFrame()` hook.
Write animations in seconds and multiply by `fps` from `useVideoConfig()`.

```tsx
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

export const FadeIn = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 2 * fps], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return <div style={{ opacity }}>Hello World!</div>;
};
```

**Important**: CSS transitions or animations are **FORBIDDEN** - they will not render correctly.
Tailwind animation classes are also **FORBIDDEN**.

---

## Timing and Interpolation

### Linear Interpolation

```ts
import { interpolate } from 'remotion';

const opacity = interpolate(frame, [0, 100], [0, 1]);

// With clamping
const opacity = interpolate(frame, [0, 100], [0, 1], {
  extrapolateRight: 'clamp',
  extrapolateLeft: 'clamp',
});
```

### Spring Animations

```ts
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

const frame = useCurrentFrame();
const { fps } = useVideoConfig();

const scale = spring({ frame, fps });
```

**Common configurations:**

```tsx
const smooth = { damping: 200 };           // Smooth, no bounce
const snappy = { damping: 20, stiffness: 200 }; // Snappy, minimal bounce
const bouncy = { damping: 8 };              // Bouncy entrance
const heavy = { damping: 15, stiffness: 80, mass: 2 }; // Heavy, slow
```

### Easing

```ts
import { interpolate, Easing } from 'remotion';

const value = interpolate(frame, [0, 100], [0, 1], {
  easing: Easing.inOut(Easing.quad),
});
```

---

## Using Videos

```tsx
import { Video } from "@remotion/media";
import { staticFile } from "remotion";

<Video src={staticFile("video.mp4")} />

// Trimming
<Video src={staticFile("video.mp4")} trimBefore={2 * fps} trimAfter={10 * fps} />

// Volume
<Video src={staticFile("video.mp4")} volume={0.5} />

// Speed
<Video src={staticFile("video.mp4")} playbackRate={2} />

// Loop
<Video src={staticFile("video.mp4")} loop />
```

---

## Using Audio

```tsx
import { Audio } from "@remotion/media";

<Audio src={staticFile("audio.mp3")} />

// Fade in
<Audio
  src={staticFile("audio.mp3")}
  volume={(f) => interpolate(f, [0, fps], [0, 1], { extrapolateRight: "clamp" })}
/>
```

---

## Images and Assets

```tsx
import { Img, staticFile } from "remotion";

<Img src={staticFile("image.png")} />
<Img src="https://example.com/image.png" />
```

---

## Sequencing

```tsx
import { Sequence, useVideoConfig } from "remotion";

const { fps } = useVideoConfig();

<>
  <Sequence from={0} durationInFrames={2 * fps}>
    <Intro />
  </Sequence>
  <Sequence from={2 * fps}>
    <MainContent />
  </Sequence>
</>
```

---

## Compositions

```tsx
import { Composition } from "remotion";

<Composition
  id="MyVideo"
  component={MyVideoComponent}
  durationInFrames={300}
  fps={30}
  width={1920}
  height={1080}
/>
```

---

## Fonts

### Google Fonts

```tsx
import { loadFont } from "@remotion/google-fonts/Roboto";

const { fontFamily } = loadFont();
<div style={{ fontFamily }}>Text</div>
```

---

## Transitions

```tsx
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

<TransitionSeries>
  <TransitionSeries.Sequence durationInFrames={100}>
    <SceneA />
  </TransitionSeries.Sequence>
  <TransitionSeries.Transition
    presentation={fade()}
    timing={linearTiming({ durationInFrames: 30 })}
  />
  <TransitionSeries.Sequence durationInFrames={100}>
    <SceneB />
  </TransitionSeries.Sequence>
</TransitionSeries>
```

Available transitions: `fade()`, `slide()`, `wipe()`, `flip()`, `clockWipe()`, `cube()`

---

## GIFs

```tsx
import { Gif } from "@remotion/gif";

<Gif src={staticFile("animation.gif")} loop />
```

---

## Lottie Animations

```tsx
import { Lottie } from "@remotion/lottie";
import animationData from "./animation.json";

<Lottie animationData={animationData} />
```

---

## 3D Content

```tsx
import { ThreeCanvas } from "@remotion/three";

<ThreeCanvas width={1920} height={1080}>
  <ambientLight intensity={0.5} />
  <mesh rotation={[0, rotation, 0]}>
    <boxGeometry args={[2, 2, 2]} />
    <meshStandardMaterial color="orange" />
  </mesh>
</ThreeCanvas>
```

---

## Transparent Videos

Render with transparency:

```bash
npx remotion render src/index.ts MyVideo out.webm --codec=vp9 --image-format=png
```

Or ProRes 4444:

```bash
npx remotion render src/index.ts MyVideo out.mov --codec=prores --prores-profile=4444
```

---

## Parameterization

```tsx
import { z } from "zod";

const schema = z.object({
  title: z.string(),
  backgroundColor: z.string(),
});

<Composition
  id="ParameterizedVideo"
  component={MyComponent}
  schema={schema}
  defaultProps={{ title: "Default", backgroundColor: "#ffffff" }}
  ...
/>
```

---

## Dynamic Metadata

```tsx
const calculateMetadata = async ({ props }) => {
  const metadata = await getVideoMetadata(props.videoUrl);
  return {
    durationInFrames: Math.floor(metadata.durationInSeconds * 30),
    width: metadata.width,
    height: metadata.height,
  };
};

<Composition calculateMetadata={calculateMetadata} ... />
```
