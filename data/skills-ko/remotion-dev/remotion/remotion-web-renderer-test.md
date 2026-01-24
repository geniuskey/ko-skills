---
name: Remotion 웹 렌더러 테스트
description: 비주얼 스냅샷 테스팅을 사용하여 Remotion 웹 렌더러에 테스트 케이스 추가
author: remotion-dev
repo_url: https://github.com/remotion-dev/remotion
---

# Remotion 웹 렌더러 테스트

웹 렌더러는 `packages/web-renderer`에 있고 테스트 스위트는 `packages/web-renderer/src/test`에 있습니다.

vitest를 사용한 비주얼 스냅샷 테스팅을 사용합니다. 테스트 파일은 다음으로 실행:

```bash
bunx vitest src/test/video.test.tsx
```

## 예시 픽스처

각 테스트는 `packages/web-renderer/src/test/fixtures`의 픽스처로 구동됩니다.

```tsx
import {AbsoluteFill} from 'remotion';

const Component: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          backgroundColor: 'red',
          width: 100,
          height: 100,
          borderRadius: 20,
        }}
      />
    </AbsoluteFill>
  );
};

export const backgroundColor = {
  component: Component,
  id: 'background-color',
  width: 200,
  height: 200,
  fps: 25,
  durationInFrames: 1,
} as const;
```

## 해당 테스트

```tsx
import {test} from 'vitest';
import {renderStillOnWeb} from '../render-still-on-web';
import {backgroundColor} from './fixtures/background-color';
import {testImage} from './utils';

test('should render background-color', async () => {
  const blob = await renderStillOnWeb({
    licenseKey: 'free-license',
    composition: backgroundColor,
    frame: 0,
    inputProps: {},
    imageFormat: 'png',
  });

  await testImage({blob, testId: 'background-color'});
});
```

## 새 테스트 추가

1. `packages/web-renderer/src/test/fixtures`에 새 픽스처 추가
2. **중요**: 미리보기 방법을 추가하려면 `packages/web-renderer/src/test/Root.tsx`에 픽스처 추가
3. `packages/web-renderer/src/test`에 새 테스트 추가
4. `bunx vitest src/test/video.test.tsx`로 테스트 실행
