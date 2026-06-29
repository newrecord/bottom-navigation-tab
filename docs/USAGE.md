# Bottom Navigation Tab 사용 가이드

이 문서는 `react-native-bottom-navigation-tab`을 Expo 56 기반 React Native 앱에서 사용하는 흐름을 설명합니다. 전체 prop과 type의 상세 계약은 [API Reference](./API_REFERENCE.md)를 확인하세요.

## 설치

```bash
npm install react-native-bottom-navigation-tab
```

SVG icon을 사용할 경우 Expo SDK에 맞는 `react-native-svg`를 설치합니다.

```bash
npx expo install react-native-svg
npx expo install --check
```

권장 방식:
- Expo 프로젝트에서는 `expo install`로 native dependency version을 맞춥니다.
- package 설치 후 `npx expo install --check`로 version drift를 확인합니다.

주의할 점:
- SVG를 쓰지 않는다면 `react-native-svg`는 필수가 아닙니다.
- `items`는 1개 이상 5개 이하이어야 합니다.

## Quick Start

```tsx
import { useState } from 'react';
import { View } from 'react-native';
import { BottomNavigationTab } from 'react-native-bottom-navigation-tab';

export default function Screen() {
  const [activeKey, setActiveKey] = useState('home');

  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <BottomNavigationTab
        activeKey={activeKey}
        onChange={setActiveKey}
        items={[
          {
            key: 'home',
            label: 'Home',
            icon: {
              type: 'image',
              source: require('./assets/home.png'),
            },
          },
          {
            key: 'search',
            label: 'Search',
            icon: {
              type: 'image',
              source: require('./assets/search.webp'),
            },
          },
        ]}
      />
    </View>
  );
}
```

권장 방식:
- 실제 app navigation과 연결할 때는 `activeKey`와 `onChange`를 함께 사용하는 controlled 방식을 권장합니다.
- standalone demo나 prototype에서는 `defaultActiveKey`만 사용하는 uncontrolled 방식도 충분합니다.

주의할 점:
- `activeKey`가 있으면 component 내부 상태보다 parent state가 우선합니다.
- 같은 tab을 다시 누르면 `onChange`는 호출되지 않습니다. 같은 tab 재선택 동작이 필요하면 item의 `onPress`를 사용하세요.

## Controlled / Uncontrolled

### Controlled

```tsx
const [activeKey, setActiveKey] = useState('feed');

<BottomNavigationTab
  activeKey={activeKey}
  onChange={(key) => {
    setActiveKey(key);
  }}
  items={items}
/>;
```

React Navigation과 함께 사용할 때는 `onChange`에서 `navigation.navigate`를 호출합니다.

```tsx
<BottomNavigationTab
  activeKey={route.name}
  onChange={(key) => {
    navigation.navigate(key);
  }}
  items={[
    { key: 'Home', label: 'Home', icon: homeIcon },
    { key: 'Settings', label: 'Settings', icon: settingsIcon },
  ]}
/>
```

### Uncontrolled

```tsx
<BottomNavigationTab
  defaultActiveKey="home"
  items={items}
/>
```

주의할 점:
- `activeKey`와 `defaultActiveKey`를 동시에 넘기면 `activeKey`가 선택 상태를 제어합니다.
- `defaultActiveKey`가 없으면 첫 번째 item의 `key`가 초기 선택값이 됩니다.

## Icon

### PNG / WebP / Remote Image

React Native `ImageSourcePropType`을 그대로 사용합니다.

```tsx
const homeIcon = {
  type: 'image' as const,
  source: require('./assets/home.png'),
};

const profileIcon = {
  type: 'image' as const,
  source: require('./assets/profile.webp'),
};

const remoteIcon = {
  type: 'image' as const,
  source: { uri: 'https://reactnative.dev/img/tiny_logo.png' },
};
```

### SVG

```tsx
import Svg, { Path } from 'react-native-svg';

function HomeSvg({ width = 24, height = 24, color = '#111827' }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24">
      <Path
        d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"
        fill="none"
        stroke={color}
        strokeWidth={2}
      />
    </Svg>
  );
}

const homeIcon = {
  type: 'svg' as const,
  component: HomeSvg,
};
```

### Custom Render

```tsx
const customIcon = {
  type: 'custom' as const,
  render: ({ active, size }) => (
    <MyIcon
      color={active ? '#2563EB' : '#94A3B8'}
      size={size}
    />
  ),
};
```

권장 방식:
- design system icon component가 있다면 `custom`을 사용합니다.
- active/inactive마다 asset이 완전히 다르면 `activeIcon`과 `inactiveIcon`을 분리합니다.

주의할 점:
- `svg` icon에는 `color`, `stroke`, `fill`, `width`, `height`가 전달됩니다.
- `image` icon의 tint는 `activeIconStyle`/`inactiveIconStyle`의 `tintColor`로 지정합니다.

## Icon + Text, Icon Only, Text Only

```tsx
const items = [
  {
    key: 'home',
    label: 'Home',
    icon: homeIcon,
  },
  {
    key: 'camera',
    icon: cameraIcon,
  },
  {
    key: 'more',
    label: 'More',
  },
];
```

권장 방식:
- 일반 tab은 icon + text를 사용합니다.
- primary action처럼 의미가 명확한 경우에만 icon only를 사용하고 `accessibilityLabel`을 지정합니다.

## 간격, Padding, Margin, Corner Radius

`iconTextGap`은 모든 tab item의 icon/text 간격을 일괄 지정합니다.

```tsx
<BottomNavigationTab
  iconTextGap={6}
  items={items}
/>
```

숫자를 넘기면 모든 방향에 적용됩니다.

```tsx
<BottomNavigationTab
  padding={12}
  margin={16}
  radius={24}
  items={items}
/>
```

방향별 지정도 가능합니다.

```tsx
<BottomNavigationTab
  padding={{
    top: 10,
    bottom: 12,
    start: 16,
    end: 16,
  }}
  margin={{
    left: 16,
    right: 16,
    bottom: 12,
  }}
  radius={{
    topLeft: 24,
    topRight: 24,
  }}
  items={items}
/>
```

주의할 점:
- `margin`은 root wrapper에 적용되어 tooltip overflow가 잘리지 않도록 유지합니다.
- `style`은 bar container에 적용되며, tooltip layer에는 직접 적용되지 않습니다.

## Active / Inactive Style

기본값은 inactive 상태에서 icon과 text에 `opacity: 0.7`이 적용되고, active 상태에서는 `opacity: 1`이 적용됩니다.

```tsx
<BottomNavigationTab
  activeIconStyle={{ tintColor: '#2563EB' }}
  inactiveIconStyle={{ tintColor: '#94A3B8' }}
  activeTextStyle={{ color: '#2563EB', fontWeight: '700' }}
  inactiveTextStyle={{ color: '#94A3B8' }}
  items={items}
/>
```

Item별 override도 가능합니다.

```tsx
const items = [
  {
    key: 'inbox',
    label: 'Inbox',
    icon: inboxIcon,
    activeIconStyle: { tintColor: '#DC2626' },
    activeTextStyle: { color: '#DC2626' },
  },
];
```

Style 우선순위:
- global default
- `BottomNavigationTab` global style
- item common style
- item active/inactive style

## Active / Inactive Icon 분리

```tsx
const items = [
  {
    key: 'home',
    label: 'Home',
    activeIcon: {
      type: 'image',
      source: require('./assets/home-filled.png'),
    },
    inactiveIcon: {
      type: 'image',
      source: require('./assets/home-outline.png'),
    },
  },
];
```

Icon fallback:
- active 상태: `activeIcon` -> `icon` -> `inactiveIcon`
- inactive 상태: `inactiveIcon` -> `icon` -> `activeIcon`

## Press, Long Press, Double Press

```tsx
const items = [
  {
    key: 'home',
    label: 'Home',
    icon: homeIcon,
    onPress: (item) => {
      console.log('press', item.key);
    },
    onLongPress: (item) => {
      console.log('long press', item.key);
    },
    onDoublePress: (item) => {
      console.log('double press', item.key);
    },
  },
];

<BottomNavigationTab
  doublePressDelay={300}
  items={items}
/>;
```

동작 규칙:
- `onPress`는 tab press 시 호출됩니다.
- 다른 tab을 선택하면 `onChange`가 호출됩니다.
- 같은 item을 `doublePressDelay` 안에 다시 누르면 `onDoublePress`가 추가로 호출됩니다.
- `disabled` item은 press, long press, double press, selection change가 동작하지 않습니다.

## Red Dot

기본 red dot입니다.

```tsx
{
  key: 'chat',
  label: 'Chat',
  icon: chatIcon,
  redDot: true,
}
```

색상과 크기를 지정할 수 있습니다.

```tsx
{
  key: 'inbox',
  label: 'Inbox',
  icon: inboxIcon,
  redDot: {
    color: '#E11D48',
    size: 10,
  },
}
```

권장 방식:
- red dot은 tab item 자체의 상태이므로 `BottomTabItem.redDot`에서 제어합니다.
- tooltip처럼 전역 controlled state로 분리하지 않습니다.

## Tooltip

Tooltip은 tab item을 강조하는 말풍선 UI입니다. 노출 상태는 `tooltip` prop 하나로 controlled 관리합니다.

```tsx
import { useState } from 'react';
import {
  BottomNavigationTab,
  type BottomTabTooltipState,
} from 'react-native-bottom-navigation-tab';

const [tooltip, setTooltip] = useState<BottomTabTooltipState | null>({
  id: 'promo-2026-summer',
  anchorKey: 'promo',
  text: '{{5만원}}할인(추가{{10%}}할인)',
  backgroundColor: '#111827',
  animation: 'scale',
  testID: 'promo-tooltip',
});

<BottomNavigationTab
  items={items}
  tooltip={tooltip}
  onTooltipPress={({ tooltip }) => {
    console.log('tooltip press', tooltip.anchorKey);
  }}
  onTooltipCloseRequest={() => {
    setTooltip(null);
  }}
/>;
```

### Tooltip 위치

기본 위치는 `anchorKey`에 해당하는 tab item의 상단 중앙입니다.

```tsx
const tooltip: BottomTabTooltipState = {
  anchorKey: 'chat',
  text: '읽지 않은 {{새 메시지}} 확인',
};
```

위치 규칙:
- tooltip body는 navigation container 밖으로 좌우 이탈하지 않습니다.
- 첫 번째/마지막 tab처럼 가장자리 anchor에 붙어도 edge는 anchor 중앙을 계속 가리킵니다.
- 기본 `margin`은 `4`입니다.
- `margin: 0`이면 tooltip body가 navigation container 가장자리에 딱 붙을 수 있습니다.
- 기본 `gap`은 `0`이며, edge가 bar와 분리되어 보이지 않도록 1px 정도 겹쳐 렌더링됩니다.

### Tooltip 스타일

```tsx
const tooltip: BottomTabTooltipState = {
  anchorKey: 'chat',
  text: '읽지 않은 {{새 메시지}} 확인',
  backgroundColor: '#0F766E',
  margin: {
    horizontal: 12,
  },
  radius: {
    topLeft: 16,
    topRight: 16,
    bottomLeft: 10,
    bottomRight: 10,
  },
  edge: {
    width: 20,
    height: 10,
    color: '#0F766E',
  },
  textStyle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  highlightTextStyle: {
    color: '#A7F3D0',
    fontWeight: '900',
  },
};
```

주의할 점:
- `margin`은 body clamp 범위에만 영향을 주고, edge 위치는 anchor 중앙을 기준으로 유지됩니다.
- 과도하게 큰 margin은 tooltip이 너무 좁아지지 않도록 내부에서 안전한 값으로 보정됩니다.
- `edge.offsetX`는 anchor 중앙에서 tail을 의도적으로 이동할 때만 사용합니다.
- `contentStyle.width`나 `contentStyle.maxWidth`를 크게 지정해도 안전 `maxWidth`가 최종 적용됩니다.

### Highlight Text

`{{}}` 안의 텍스트에는 `highlightTextStyle`이 적용되고, 나머지 텍스트에는 `textStyle`이 적용됩니다.

```tsx
const tooltip: BottomTabTooltipState = {
  anchorKey: 'promo',
  text: '{{5만원}}할인(추가{{10%}}할인)',
};
```

위 문구에서 `5만원`, `10%`는 강조 style이고, `할인`, `(추가`, `할인)`은 일반 style입니다.

주의할 점:
- 중괄호 문법이 깨진 경우 crash 없이 전체 문구를 일반 텍스트로 표시합니다.
- 중첩된 `{{` 또는 비어 있는 `{{}}`는 깨진 문법으로 처리합니다.

### Tooltip 닫기

Tooltip 닫기는 controlled 방식입니다. component는 닫기 요청만 보내며, 실제 숨김 처리는 parent가 `tooltip={null}`로 반영합니다.

```tsx
const tooltip: BottomTabTooltipState = {
  anchorKey: 'chat',
  text: '읽지 않은 {{새 메시지}} 확인',
  closeButton: {
    accessibilityLabel: 'Close promotion tooltip',
    color: '#FFFFFF',
    icon: {
      type: 'svg',
      component: CloseIcon,
    },
    size: 15,
  },
};

<BottomNavigationTab
  items={items}
  tooltip={tooltip}
  onTooltipCloseRequest={({ reason }) => {
    console.log(reason); // 'closeButton' | 'autoClose'
    setTooltip(null);
  }}
/>;
```

자동 닫기도 같은 방식입니다.

```tsx
const tooltip: BottomTabTooltipState = {
  anchorKey: 'profile',
  text: '{{2.5초}} 뒤 자동 닫힘',
  autoCloseMs: 2500,
};
```

권장 방식:
- `closeButton: true`는 기본 close icon을 사용합니다.
- 다른 icon이 필요하면 `closeButton.icon`에 `svg`, `image`, `custom`을 넘깁니다.
- 수동 닫기는 parent state에서 직접 `setTooltip(null)`을 호출합니다.

### Tooltip Lifecycle

```tsx
const tooltip: BottomTabTooltipState = {
  id: 'promo-round-2',
  anchorKey: 'promo',
  text: '{{오늘만}} 할인',
  autoCloseMs: 3000,
};
```

Lifecycle key는 `id`, `anchorKey`, `text`를 기준으로 계산됩니다.

동작 규칙:
- 같은 `id`, `anchorKey`, `text`를 가진 inline object가 rerender되어도 enter animation, layout reset, auto close timer는 재시작되지 않습니다.
- 같은 tooltip을 다시 보여주면서 timer와 enter animation을 새로 시작해야 한다면 `id`를 새 값으로 바꿉니다.
- `id`가 없으면 `anchorKey`와 `text`가 사실상 lifecycle 기준이 됩니다.

## Animation

기본값은 animation 없음입니다.

```tsx
<BottomNavigationTab
  animation="none"
  items={items}
/>
```

Preset을 사용할 수 있습니다.

```tsx
<BottomNavigationTab
  animation={{
    target: 'both',
    active: 'bounce',
    inactive: 'fade',
  }}
  items={items}
/>
```

직접 값을 지정할 수도 있습니다.

```tsx
<BottomNavigationTab
  animation={{
    target: 'icon',
    active: {
      scale: 1.12,
      translateY: -2,
      duration: 180,
    },
    inactive: {
      scale: 1,
      opacity: 0.78,
      duration: 140,
    },
  }}
  items={items}
/>
```

Tooltip animation은 tab selection animation과 별도로 설정합니다.

```tsx
const tooltip: BottomTabTooltipState = {
  anchorKey: 'promo',
  text: '{{이벤트}} 진행 중',
  animation: {
    enter: 'scale',
    exit: {
      opacity: 0,
      scale: 0.96,
      translateY: 6,
      duration: 140,
    },
  },
};
```

## 권장 Layout

일반적으로 app screen에서는 safe area와 함께 아래쪽에 배치합니다.

```tsx
import { SafeAreaView, View } from 'react-native';

export default function RootScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {/* screen content */}
      </View>

      <BottomNavigationTab
        padding={{ top: 8, bottom: 8, horizontal: 12 }}
        items={items}
      />
    </SafeAreaView>
  );
}
```

주의할 점:
- tooltip은 bottom navigation 영역 위로 overflow되어 표시됩니다.
- parent container가 `overflow: 'hidden'`이면 tooltip이 잘릴 수 있습니다.
- iOS/Android safe area 처리는 app layout에서 관리합니다.

## Sample App 실행

저장소의 `example` 폴더에는 여러 Bottom Navigation Tab variant와 tooltip showcase가 포함되어 있습니다.

```bash
cd example
npm install
npx expo start
```

검증 명령:

```bash
npm run typecheck
npm test -- --runInBand
npm run build
npm run check:main
npm pack --dry-run
cd example
npm run typecheck
npx expo install --check
```
