# Bottom Navigation Tab 사용 가이드

이 문서는 `react-native-bottom-navigation-tab`을 Expo 56 기반 React Native 앱에서 사용하는 방법을 설명합니다.

## 설치

```bash
npm install react-native-bottom-navigation-tab
```

SVG icon을 사용할 경우 Expo SDK에 맞는 `react-native-svg` 버전을 설치합니다.

```bash
npx expo install react-native-svg
```

Expo SDK 56 프로젝트에서는 dependency version drift를 줄이기 위해 설치 후 다음 명령을 한 번 확인하는 것을 권장합니다.

```bash
npx expo install --check
```

## 빠른 시작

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

## 기본 개념

`BottomNavigationTab`은 최대 5개의 tab item을 지원합니다.

- `activeKey`를 넘기면 controlled component로 동작합니다.
- `defaultActiveKey`만 넘기면 component 내부에서 선택 상태를 관리합니다.
- `items`는 반드시 1개 이상, 5개 이하이어야 합니다.
- 각 item은 `icon`, `label` 중 하나 이상을 갖는 구성을 권장합니다.

## Controlled 사용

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

React Navigation과 함께 사용할 때는 `onChange`에서 `navigation.navigate`를 호출하면 됩니다.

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

## Uncontrolled 사용

```tsx
<BottomNavigationTab
  defaultActiveKey="home"
  items={items}
/>
```

간단한 prototype, standalone screen, sample app에서는 이 방식이 편합니다.

## Icon 사용

### PNG / WebP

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
```

Remote image도 사용할 수 있습니다.

```tsx
const remoteIcon = {
  type: 'image' as const,
  source: { uri: 'https://reactnative.dev/img/tiny_logo.png' },
};
```

### SVG

SVG는 `react-native-svg` component를 넘깁니다.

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

### Custom render

기존 design system icon component가 있다면 `custom` renderer로 감싸서 사용할 수 있습니다.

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

## Icon과 Text 간격

모든 tab item의 icon/text 간격을 일괄 지정합니다.

```tsx
<BottomNavigationTab
  iconTextGap={6}
  items={items}
/>
```

## Padding, Margin, Corner Radius

숫자를 넘기면 모든 방향에 적용됩니다.

```tsx
<BottomNavigationTab
  padding={12}
  margin={16}
  radius={24}
  items={items}
/>
```

방향별로도 지정할 수 있습니다.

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

## Background Color

```tsx
<BottomNavigationTab
  backgroundColor="#FFFFFF"
  items={items}
/>
```

## Active / Inactive Style

기본값은 inactive 상태에서 icon과 text에 `opacity: 0.7`이 적용됩니다.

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
    activeTextStyle: { color: '#DC2626' },
    activeIconStyle: { tintColor: '#DC2626' },
  },
];
```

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

`onPress`는 선택 상태 변경과 함께 즉시 호출됩니다. 같은 item을 짧은 시간 안에 다시 누르면 `onDoublePress`가 추가로 호출됩니다.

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

## Tooltip

Tooltip은 tab item을 강조하는 말풍선 UI입니다. `redDot`은 item 상태에 남겨두고, tooltip 노출은 `tooltip` prop으로 별도 controlled state에서 관리합니다.

```tsx
import { useState } from 'react';
import {
  BottomNavigationTab,
  type BottomTabTooltipState,
} from 'react-native-bottom-navigation-tab';

const [tooltip, setTooltip] = useState<BottomTabTooltipState | null>({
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

기본 위치는 `anchorKey`에 해당하는 tab item의 상단 중앙입니다. 첫 번째/마지막 tab처럼 가장자리 anchor에 붙어도 tooltip body는 navigation container 밖으로 나가지 않으며, edge는 anchor 중앙을 계속 가리킵니다. 기본 좌우 `margin`은 `4`입니다. `margin: 0`을 주면 tooltip body가 navigation container의 왼쪽/오른쪽 가장자리에 딱 붙을 수 있습니다. margin은 body의 clamp 범위에만 영향을 주며, edge의 위치는 계속 anchor 중앙을 기준으로 계산됩니다. 기본 `gap`은 `0`이라 edge 끝이 bottom navigation bar와 떨어져 보이지 않고, 흰 틈을 막기 위해 기본 상태에서는 edge가 bar 쪽으로 살짝 겹칩니다.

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

`margin`은 tooltip body가 navigation container 좌우 끝에 얼마나 가까이 갈 수 있는지를 정합니다. `number` 또는 `EdgeInsets` 형태를 사용할 수 있으며, tooltip 위치 계산에는 `left`, `right`, `start`, `end`, `horizontal` 값이 반영됩니다. margin을 크게 주어 body가 안쪽으로 밀려도 edge는 anchor tab item 중앙을 계속 가리킵니다.

margin이 과도하게 큰 경우에는 tooltip body가 지나치게 좁아지지 않도록 내부에서 안전한 최대값으로 자동 보정됩니다. 이때도 edge 위치는 margin을 따라 이동하지 않고 anchor 중앙을 유지합니다.

`gap`은 tooltip edge 끝과 bottom navigation bar 사이의 거리입니다. 기본값은 `0`이며, 필요할 때만 `gap: 8`처럼 띄울 수 있습니다. `gap: 0`에서는 edge가 bar와 분리되어 보이지 않도록 1px 정도 겹쳐 렌더링됩니다. `edge.offsetX`는 anchor 중앙을 기준으로 tail을 좌우로 의도적으로 옮기고 싶을 때만 사용하세요.

`{{}}` 안의 텍스트는 `highlightTextStyle`이 적용되고, 나머지 텍스트는 `textStyle`이 적용됩니다.

```tsx
text: '{{5만원}}할인(추가{{10%}}할인)';
```

위 문구에서 `5만원`, `10%`는 같은 강조 style이고, `할인`, `(추가`, `할인)`은 일반 style입니다. 중괄호 문법이 깨진 문구는 crash 없이 전체를 일반 텍스트로 표시합니다.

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

`closeButton: true`를 넘기면 기본 close icon이 표시됩니다. 다른 icon을 쓰고 싶다면 `closeButton.icon`에 `svg`, `image`, `custom` icon을 넘기면 됩니다. `color`와 `size`는 기본 icon, SVG icon, custom render state에 전달되며, image icon은 기본적으로 `color`가 tint로 적용됩니다.

자동 닫기도 같은 방식으로 동작합니다.

```tsx
const tooltip: BottomTabTooltipState = {
  anchorKey: 'profile',
  text: '{{2.5초}} 뒤 자동 닫힘',
  autoCloseMs: 2500,
};
```

수동 닫기는 parent state에서 직접 `setTooltip(null)`을 호출하면 됩니다.

### Tooltip Animation

기본값은 animation 없음입니다.

```tsx
const tooltip: BottomTabTooltipState = {
  anchorKey: 'promo',
  text: '{{이벤트}} 진행 중',
  animation: 'slideUp',
};
```

enter/exit animation을 다르게 줄 수도 있습니다.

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

## Sample App 실행

저장소의 `example` 폴더에는 여러 Bottom Navigation Tab variant를 확인할 수 있는 Expo app이 있습니다.

```bash
cd example
npm install
npx expo start
```

SVG dependency version은 Expo CLI로 맞추는 것을 권장합니다.

```bash
npx expo install react-native-svg
```

## API 요약

| Prop | Type | 설명 |
| --- | --- | --- |
| `items` | `BottomTabItem[]` | 1개 이상 5개 이하의 tab item |
| `activeKey` | `string` | controlled active key |
| `defaultActiveKey` | `string` | uncontrolled 초기 active key |
| `onChange` | `(key, item, index) => void` | active item 변경 callback |
| `iconTextGap` | `number` | icon과 text 사이의 공통 간격 |
| `iconSize` | `number` | 기본 icon size |
| `padding` | `number \| EdgeInsets` | container padding |
| `margin` | `number \| EdgeInsets` | container margin |
| `radius` | `number \| CornerRadius` | container corner radius |
| `backgroundColor` | `string` | container background color |
| `animation` | `'none' \| BottomTabAnimationConfig` | active/inactive transition |
| `tooltip` | `BottomTabTooltipState \| null` | controlled tooltip state |
| `onTooltipPress` | `(payload) => void` | tooltip 선택 callback |
| `onTooltipCloseRequest` | `(payload) => void` | close button/auto close 닫기 요청 |
| `doublePressDelay` | `number` | double press 감지 시간 |

## 검증 방법

```bash
npm run typecheck
npm test
npm run build
cd example
npm install
npm run typecheck
npx expo install --check
npx expo start
```

기대 결과:

- 5개 이하의 tab item이 정상 렌더링됩니다.
- 6개 이상의 item을 넘기면 명확한 error가 발생합니다.
- `png`, `webp`, `svg`, custom icon이 렌더링됩니다.
- active/inactive style, red dot, tooltip, animation, press callback이 동작합니다.
