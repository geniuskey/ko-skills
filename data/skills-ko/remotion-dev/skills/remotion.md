---
name: Remotion 모범 사례
description: "React로 비디오를 만드는 Remotion의 종합 가이드. 애니메이션, 타이밍, 미디어 처리, 자막, 3D 등 32개 규칙 포함."
tags:
  - Remotion
  - 비디오
  - React
  - 애니메이션
---

# Remotion 모범 사례

React를 사용하여 프로그래매틱하게 비디오를 생성하는 Remotion의 도메인별 지식을 제공합니다.

## 목차

1. [애니메이션 기초](#애니메이션-기초)
2. [타이밍과 보간](#타이밍과-보간)
3. [비디오 사용](#비디오-사용)
4. [오디오 사용](#오디오-사용)
5. [이미지와 에셋](#이미지와-에셋)
6. [시퀀싱](#시퀀싱)
7. [트리밍](#트리밍)
8. [컴포지션](#컴포지션)
9. [폰트](#폰트)
10. [자막과 캡션](#자막과-캡션)
11. [텍스트 애니메이션](#텍스트-애니메이션)
12. [트랜지션](#트랜지션)
13. [GIF 사용](#gif-사용)
14. [Lottie 애니메이션](#lottie-애니메이션)
15. [차트와 데이터 시각화](#차트와-데이터-시각화)
16. [3D 콘텐츠](#3d-콘텐츠)
17. [지도](#지도)
18. [DOM 노드 측정](#dom-노드-측정)
19. [텍스트 측정](#텍스트-측정)
20. [투명 비디오](#투명-비디오)
21. [파라미터화](#파라미터화)
22. [동적 메타데이터](#동적-메타데이터)
23. [Mediabunny 유틸리티](#mediabunny-유틸리티)
24. [TailwindCSS](#tailwindcss)

---

## 애니메이션 기초

모든 애니메이션은 반드시 `useCurrentFrame()` 훅으로 구동해야 합니다.
애니메이션을 초 단위로 작성하고 `useVideoConfig()`의 `fps` 값을 곱합니다.

```tsx
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

export const FadeIn = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 2 * fps], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ opacity }}>Hello World!</div>
  );
};
```

**중요**: CSS 트랜지션이나 애니메이션은 **금지**됩니다 - 올바르게 렌더링되지 않습니다.
Tailwind 애니메이션 클래스도 **금지**됩니다.

---

## 타이밍과 보간

### 선형 보간

`interpolate` 함수로 간단한 선형 보간을 수행합니다.

```ts
import { interpolate } from 'remotion';

// 100프레임 동안 0에서 1로
const opacity = interpolate(frame, [0, 100], [0, 1]);
```

기본적으로 값은 클램핑되지 않으므로 범위를 벗어날 수 있습니다:

```ts
const opacity = interpolate(frame, [0, 100], [0, 1], {
  extrapolateRight: 'clamp',
  extrapolateLeft: 'clamp',
});
```

### 스프링 애니메이션

스프링 애니메이션은 더 자연스러운 모션을 제공합니다.

```ts
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

const frame = useCurrentFrame();
const { fps } = useVideoConfig();

const scale = spring({
  frame,
  fps,
});
```

**물리적 속성** - 기본 설정: `mass: 1, damping: 10, stiffness: 100`

```tsx
// 일반적인 설정들
const smooth = { damping: 200 };           // 부드럽게, 바운스 없음 (미묘한 등장)
const snappy = { damping: 20, stiffness: 200 }; // 빠르게, 최소 바운스 (UI 요소)
const bouncy = { damping: 8 };              // 바운스 있는 등장 (경쾌한 애니메이션)
const heavy = { damping: 15, stiffness: 80, mass: 2 }; // 무겁고, 느리게, 작은 바운스
```

**지연과 지속시간**:

```tsx
// 지연
const entrance = spring({
  frame,
  fps,
  delay: 20, // 20프레임 지연
});

// 지속시간 설정
const stretched = spring({
  frame,
  fps,
  durationInFrames: 40,
});
```

**스프링과 interpolate 조합**:

```tsx
const springProgress = spring({ frame, fps });
const rotation = interpolate(springProgress, [0, 1], [0, 360]);

<div style={{ rotate: rotation + 'deg' }} />;
```

### 이징

```ts
import { interpolate, Easing } from 'remotion';

const value = interpolate(frame, [0, 100], [0, 1], {
  easing: Easing.inOut(Easing.quad),
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
```

**이징 종류**:
- `Easing.in` - 느리게 시작하여 가속
- `Easing.out` - 빠르게 시작하여 감속
- `Easing.inOut` - 둘 다

**커브** (선형에서 급격함 순서):
- `Easing.quad`, `Easing.sin`, `Easing.exp`, `Easing.circle`

**베지어 커브**:

```ts
const value = interpolate(frame, [0, 100], [0, 1], {
  easing: Easing.bezier(0.8, 0.22, 0.96, 0.65),
});
```

---

## 비디오 사용

### 설치

```bash
npx remotion add @remotion/media
```

### 기본 사용법

```tsx
import { Video } from "@remotion/media";
import { staticFile } from "remotion";

export const MyComposition = () => {
  return <Video src={staticFile("video.mp4")} />;
};

// 원격 URL도 지원
<Video src="https://remotion.media/video.mp4" />
```

### 트리밍

```tsx
const { fps } = useVideoConfig();

<Video
  src={staticFile("video.mp4")}
  trimBefore={2 * fps}  // 처음 2초 건너뛰기
  trimAfter={10 * fps}  // 10초 지점에서 끝
/>
```

### 볼륨

```tsx
// 정적 볼륨
<Video src={staticFile("video.mp4")} volume={0.5} />

// 동적 볼륨 (페이드 인)
<Video
  src={staticFile("video.mp4")}
  volume={(f) => interpolate(f, [0, 1 * fps], [0, 1], { extrapolateRight: "clamp" })}
/>

// 음소거
<Video src={staticFile("video.mp4")} muted />
```

### 재생 속도

```tsx
<Video src={staticFile("video.mp4")} playbackRate={2} />   {/* 2배속 */}
<Video src={staticFile("video.mp4")} playbackRate={0.5} /> {/* 절반 속도 */}
```

### 루프

```tsx
<Video src={staticFile("video.mp4")} loop />

// 루프 시 볼륨 동작
<Video
  src={staticFile("video.mp4")}
  loop
  loopVolumeCurveBehavior="extend" // 프레임 카운트 계속 증가
  volume={(f) => interpolate(f, [0, 300], [1, 0])}
/>
```

### 피치

```tsx
<Video src={staticFile("video.mp4")} toneFrequency={1.5} /> {/* 높은 피치 */}
<Video src={staticFile("video.mp4")} toneFrequency={0.8} /> {/* 낮은 피치 */}
```

---

## 오디오 사용

### 설치

```bash
npx remotion add @remotion/media
```

### 기본 사용법

```tsx
import { Audio } from "@remotion/media";
import { staticFile } from "remotion";

<Audio src={staticFile("audio.mp3")} />
```

### 트리밍

```tsx
const { fps } = useVideoConfig();

<Audio
  src={staticFile("audio.mp3")}
  trimBefore={5 * fps}   // 처음 5초 건너뛰기
  trimAfter={30 * fps}   // 30초 지점에서 끝
/>
```

### 볼륨과 페이드

```tsx
// 페이드 인
<Audio
  src={staticFile("audio.mp3")}
  volume={(f) => interpolate(f, [0, fps], [0, 1], { extrapolateRight: "clamp" })}
/>

// 페이드 아웃
const { durationInFrames, fps } = useVideoConfig();
<Audio
  src={staticFile("audio.mp3")}
  volume={(f) =>
    interpolate(f, [durationInFrames - fps, durationInFrames], [1, 0], {
      extrapolateLeft: "clamp",
    })
  }
/>
```

### 속도와 피치

```tsx
// 속도 변경
<Audio src={staticFile("audio.mp3")} playbackRate={1.5} />

// 피치 변경 (속도 유지)
<Audio src={staticFile("audio.mp3")} toneFrequency={1.2} />
```

---

## 이미지와 에셋

### 이미지 임베딩

```tsx
import { Img, staticFile } from "remotion";

// 로컬 이미지
<Img src={staticFile("image.png")} />

// 원격 이미지
<Img src="https://example.com/image.png" />
```

### 스타일링

```tsx
<Img
  src={staticFile("photo.jpg")}
  style={{
    width: 500,
    height: 300,
    objectFit: "cover",
    position: "absolute",
    top: 50,
    left: 100,
  }}
/>
```

### 오류 처리

```tsx
<Img
  src={staticFile("image.png")}
  onError={(e) => console.error("이미지 로드 실패:", e)}
/>
```

### 에셋 가져오기

에셋은 `public/` 폴더에서 `staticFile()`로 가져오거나 직접 import합니다.

```tsx
import { staticFile } from "remotion";

// public 폴더에서
<Video src={staticFile("video.mp4")} />

// 직접 import
import myVideo from "./assets/video.mp4";
<Video src={myVideo} />
```

---

## 시퀀싱

`<Sequence>` 컴포넌트로 타임라인의 특정 지점에 요소를 배치합니다.

### 기본 시퀀싱

```tsx
import { Sequence, useVideoConfig } from "remotion";

const { fps } = useVideoConfig();

<>
  <Sequence from={0} durationInFrames={2 * fps}>
    <Intro />
  </Sequence>
  <Sequence from={2 * fps} durationInFrames={3 * fps}>
    <MainContent />
  </Sequence>
  <Sequence from={5 * fps}>
    <Outro />
  </Sequence>
</>
```

### 시퀀스 오프셋

`<Sequence>` 내부에서 `useCurrentFrame()`은 0부터 시작합니다:

```tsx
<Sequence from={100}>
  <MyComponent /> {/* 내부에서 frame은 0부터 시작 */}
</Sequence>
```

### 빠른 시작 (네거티브 from)

애니메이션 중간부터 시작하려면 음수 from을 사용:

```tsx
<Sequence from={-50}>
  <AnimatedComponent /> {/* 50프레임 진행된 상태로 시작 */}
</Sequence>
```

---

## 트리밍

### Sequence로 지연

```tsx
const { fps } = useVideoConfig();

<Sequence from={2 * fps}>
  <MyAnimation /> {/* 2초 후 시작 */}
</Sequence>
```

### Sequence로 시작 트리밍

```tsx
<Sequence from={-30}>
  <MyAnimation /> {/* 처음 30프레임 건너뛰기 */}
</Sequence>
```

### 지속시간 제한

```tsx
<Sequence durationInFrames={100}>
  <MyAnimation /> {/* 100프레임 후 종료 */}
</Sequence>
```

### 조합

```tsx
const { fps } = useVideoConfig();

<Sequence from={1 * fps} durationInFrames={3 * fps}>
  <Sequence from={-30}>
    <MyAnimation /> {/* 1초 후 시작, 처음 30프레임 건너뛰기, 3초 재생 */}
  </Sequence>
</Sequence>
```

---

## 컴포지션

### 기본 컴포지션

```tsx
import { Composition } from "remotion";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyVideo"
        component={MyVideoComponent}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
```

### 폴더로 구성

```tsx
import { Composition, Folder } from "remotion";

<Folder name="Intros">
  <Composition id="IntroA" ... />
  <Composition id="IntroB" ... />
</Folder>
```

### 기본 Props

```tsx
<Composition
  id="MyVideo"
  component={MyComponent}
  defaultProps={{
    title: "기본 제목",
    color: "#ff0000",
  }}
  ...
/>
```

### Still (정적 이미지)

```tsx
import { Still } from "remotion";

<Still
  id="Thumbnail"
  component={ThumbnailComponent}
  width={1280}
  height={720}
  defaultProps={{ title: "미리보기" }}
/>
```

---

## 폰트

### Google Fonts

```tsx
import { loadFont } from "@remotion/google-fonts/Roboto";

const { fontFamily } = loadFont();

<div style={{ fontFamily }}>텍스트</div>
```

특정 굵기/스타일:

```tsx
const { fontFamily } = loadFont("normal", {
  weights: ["400", "700"],
  subsets: ["latin", "korean"],
});
```

### 로컬 폰트

```tsx
import { staticFile } from "remotion";

const fontFace = new FontFace("MyFont", `url(${staticFile("fonts/MyFont.woff2")})`);

await fontFace.load();
document.fonts.add(fontFace);
```

### 폰트 로딩 대기

```tsx
import { continueRender, delayRender, staticFile } from "remotion";

const MyComponent = () => {
  const [handle] = useState(() => delayRender());

  useEffect(() => {
    const font = new FontFace("MyFont", `url(${staticFile("fonts/MyFont.woff2")})`);
    font.load().then(() => {
      document.fonts.add(font);
      continueRender(handle);
    });
  }, [handle]);

  return <div style={{ fontFamily: "MyFont" }}>텍스트</div>;
};
```

---

## 자막과 캡션

### SRT 파싱

```tsx
import { parseSrt } from "@remotion/captions";
import subtitles from "./subtitles.srt";

const parsed = parseSrt({ input: subtitles });
// [{ text: "안녕하세요", startMs: 0, endMs: 2000 }, ...]
```

### 캡션 표시

```tsx
import { parseSrt } from "@remotion/captions";
import { useCurrentFrame, useVideoConfig } from "remotion";

const DisplayCaptions = ({ srtContent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const captions = parseSrt({ input: srtContent });
  const currentTimeMs = (frame / fps) * 1000;

  const currentCaption = captions.find(
    (c) => currentTimeMs >= c.startMs && currentTimeMs < c.endMs
  );

  return currentCaption ? (
    <div className="caption">{currentCaption.text}</div>
  ) : null;
};
```

### 오디오에서 캡션 생성

```tsx
import { transcribe } from "@remotion/install-whisper-cpp";

const result = await transcribe({
  inputPath: "/path/to/audio.mp3",
  whisperPath: "/path/to/whisper",
  model: "medium",
});

// result.captions: [{ text: "...", startMs: 0, endMs: 1000 }, ...]
```

---

## 텍스트 애니메이션

`@remotion/layout-utils` 패키지로 단어별/글자별 애니메이션을 구현합니다.

```tsx
import { measureText } from "@remotion/layout-utils";
import { interpolate, useCurrentFrame } from "remotion";

const AnimatedText = ({ text }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: "flex" }}>
      {text.split("").map((char, i) => {
        const delay = i * 3;
        const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <span key={i} style={{ opacity }}>
            {char}
          </span>
        );
      })}
    </div>
  );
};
```

---

## 트랜지션

### 기본 페이드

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

### 슬라이드

```tsx
import { slide } from "@remotion/transitions/slide";

<TransitionSeries.Transition
  presentation={slide({ direction: "from-left" })}
  timing={linearTiming({ durationInFrames: 30 })}
/>
```

### 와이프

```tsx
import { wipe } from "@remotion/transitions/wipe";

<TransitionSeries.Transition
  presentation={wipe({ direction: "from-left" })}
  timing={springTiming({ config: { damping: 200 } })}
/>
```

### 사용 가능한 트랜지션

- `fade()` - 페이드 인/아웃
- `slide()` - 슬라이드 (from-left, from-right, from-top, from-bottom)
- `wipe()` - 와이프
- `flip()` - 플립
- `clockWipe()` - 시계방향 와이프
- `cube()` - 3D 큐브 회전

---

## GIF 사용

### 설치

```bash
npx remotion add @remotion/gif
```

### 기본 사용법

```tsx
import { Gif } from "@remotion/gif";
import { staticFile } from "remotion";

<Gif src={staticFile("animation.gif")} />
```

### 타임라인 동기화

```tsx
import { Gif } from "@remotion/gif";
import { useCurrentFrame, useVideoConfig } from "remotion";

const frame = useCurrentFrame();
const { fps } = useVideoConfig();

<Gif
  src={staticFile("animation.gif")}
  playbackRate={1}
  loopBehavior="loop"
/>
```

### 특정 프레임에서 시작

```tsx
<Sequence from={-20}>
  <Gif src={staticFile("animation.gif")} />
</Sequence>
```

---

## Lottie 애니메이션

### 설치

```bash
npx remotion add @remotion/lottie
```

### 기본 사용법

```tsx
import { Lottie } from "@remotion/lottie";
import animationData from "./animation.json";

<Lottie animationData={animationData} />
```

### 타임라인 동기화

Lottie 애니메이션은 자동으로 Remotion 타임라인과 동기화됩니다.

```tsx
<Lottie
  animationData={animationData}
  playbackRate={1}   // 속도 조절
  direction={1}      // 1: 정방향, -1: 역방향
/>
```

---

## 차트와 데이터 시각화

Recharts나 D3.js를 사용하여 애니메이션 차트를 만들 수 있습니다.

```tsx
import { interpolate, useCurrentFrame } from "remotion";

const AnimatedBarChart = ({ data }) => {
  const frame = useCurrentFrame();

  return (
    <svg width={400} height={300}>
      {data.map((item, i) => {
        const height = interpolate(
          frame,
          [i * 10, i * 10 + 30],
          [0, item.value],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        return (
          <rect
            key={i}
            x={i * 50}
            y={300 - height}
            width={40}
            height={height}
            fill={item.color}
          />
        );
      })}
    </svg>
  );
};
```

---

## 3D 콘텐츠

### Three.js 설정

```bash
npm install three @react-three/fiber @react-three/drei
npx remotion add @remotion/three
```

### 기본 3D 장면

```tsx
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";

const My3DScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rotation = (frame / fps) * Math.PI * 2;

  return (
    <ThreeCanvas width={1920} height={1080}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <mesh rotation={[0, rotation, 0]}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    </ThreeCanvas>
  );
};
```

### 카메라 제어

```tsx
import { useThree } from "@react-three/fiber";

const CameraController = () => {
  const frame = useCurrentFrame();
  const { camera } = useThree();

  useEffect(() => {
    camera.position.z = 5 + Math.sin(frame * 0.05) * 2;
    camera.updateProjectionMatrix();
  }, [frame, camera]);

  return null;
};
```

---

## 지도

Mapbox를 사용하여 지도를 애니메이션화할 수 있습니다.

```bash
npm install mapbox-gl
```

```tsx
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import mapboxgl from "mapbox-gl";

const AnimatedMap = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mapContainer = useRef(null);

  const zoom = interpolate(frame, [0, 3 * fps], [10, 15], {
    extrapolateRight: "clamp",
  });

  useEffect(() => {
    if (mapContainer.current) {
      const map = new mapboxgl.Map({
        container: mapContainer.current,
        style: "mapbox://styles/mapbox/streets-v11",
        center: [126.978, 37.566], // 서울
        zoom,
        interactive: false,
      });

      return () => map.remove();
    }
  }, [zoom]);

  return <div ref={mapContainer} style={{ width: "100%", height: "100%" }} />;
};
```

---

## DOM 노드 측정

```tsx
import { measureText } from "@remotion/layout-utils";

const textMetrics = measureText({
  text: "Hello World",
  fontFamily: "Arial",
  fontSize: 48,
  fontWeight: "bold",
});

console.log(textMetrics.width, textMetrics.height);
```

---

## 텍스트 측정

### 텍스트 크기 측정

```tsx
import { measureText } from "@remotion/layout-utils";

const { width, height } = measureText({
  text: "안녕하세요",
  fontFamily: "Pretendard",
  fontSize: 32,
  fontWeight: "400",
});
```

### 컨테이너에 텍스트 맞추기

```tsx
import { fitText } from "@remotion/layout-utils";

const FittedText = ({ text, maxWidth }) => {
  const { fontSize } = fitText({
    text,
    withinWidth: maxWidth,
    fontFamily: "Arial",
  });

  return <div style={{ fontSize }}>{text}</div>;
};
```

### 오버플로우 확인

```tsx
import { measureText } from "@remotion/layout-utils";

const willOverflow = (text, fontSize, maxWidth) => {
  const { width } = measureText({
    text,
    fontFamily: "Arial",
    fontSize,
  });
  return width > maxWidth;
};
```

---

## 투명 비디오

투명 배경으로 비디오를 렌더링하려면:

```tsx
// 컴포지션에서 투명 배경 사용
export const TransparentVideo = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      <MyContent />
    </AbsoluteFill>
  );
};
```

렌더링 시:

```bash
npx remotion render src/index.ts MyVideo out.webm --codec=vp9 --image-format=png
```

또는 ProRes 4444:

```bash
npx remotion render src/index.ts MyVideo out.mov --codec=prores --prores-profile=4444
```

---

## 파라미터화

Zod 스키마로 비디오를 파라미터화할 수 있습니다.

```tsx
import { z } from "zod";
import { Composition } from "remotion";

const schema = z.object({
  title: z.string(),
  backgroundColor: z.string(),
  duration: z.number(),
});

export const RemotionRoot = () => {
  return (
    <Composition
      id="ParameterizedVideo"
      component={MyComponent}
      schema={schema}
      defaultProps={{
        title: "기본 제목",
        backgroundColor: "#ffffff",
        duration: 10,
      }}
      durationInFrames={300}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
```

---

## 동적 메타데이터

`calculateMetadata`로 props를 기반으로 컴포지션 설정을 동적으로 계산합니다.

```tsx
import { Composition, CalculateMetadataFunction } from "remotion";
import { getVideoMetadata } from "@remotion/media-utils";

type Props = {
  videoUrl: string;
};

const calculateMetadata: CalculateMetadataFunction<Props> = async ({ props }) => {
  const metadata = await getVideoMetadata(props.videoUrl);

  return {
    durationInFrames: Math.floor(metadata.durationInSeconds * 30),
    width: metadata.width,
    height: metadata.height,
    fps: 30,
  };
};

<Composition
  id="DynamicVideo"
  component={MyComponent}
  calculateMetadata={calculateMetadata}
  defaultProps={{ videoUrl: "https://example.com/video.mp4" }}
/>
```

---

## Mediabunny 유틸리티

### 비디오 길이 가져오기

```tsx
import { getVideoMetadata } from "@remotion/media-utils";

const metadata = await getVideoMetadata(staticFile("video.mp4"));
console.log(metadata.durationInSeconds);
```

### 오디오 길이 가져오기

```tsx
import { getAudioDurationInSeconds } from "@remotion/media-utils";

const duration = await getAudioDurationInSeconds(staticFile("audio.mp3"));
```

### 비디오 크기 가져오기

```tsx
const metadata = await getVideoMetadata(staticFile("video.mp4"));
console.log(metadata.width, metadata.height);
```

### 프레임 추출

```tsx
import { getVideoFrames } from "@remotion/media-utils";

const frames = await getVideoFrames({
  src: staticFile("video.mp4"),
  startFrame: 0,
  endFrame: 10,
});
```

### 디코딩 가능 여부 확인

```tsx
import { canDecodeVideo } from "@remotion/media-utils";

const canDecode = await canDecodeVideo("video/webm; codecs=vp9");
```

---

## TailwindCSS

Remotion에서 TailwindCSS를 사용할 수 있지만, **애니메이션 클래스는 금지**됩니다.

```tsx
// 허용됨: 정적 스타일
<div className="bg-blue-500 text-white p-4 rounded-lg">
  콘텐츠
</div>

// 금지됨: 애니메이션 클래스
<div className="animate-bounce"> {/* 이것은 작동하지 않음! */}
  콘텐츠
</div>
```

대신 `useCurrentFrame()`과 `interpolate`를 사용하세요:

```tsx
const frame = useCurrentFrame();
const translateY = interpolate(frame % 30, [0, 15, 30], [0, -10, 0]);

<div style={{ transform: `translateY(${translateY}px)` }}>
  콘텐츠
</div>
```
