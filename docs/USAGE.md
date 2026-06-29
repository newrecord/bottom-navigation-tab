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
| `doublePressDelay` | `number` | double press 감지 시간 |

## 검증 방법

```bash
npm run typecheck
npm run build
cd example
npm install
npx expo start
```

기대 결과:

- 5개 이하의 tab item이 정상 렌더링됩니다.
- 6개 이상의 item을 넘기면 명확한 error가 발생합니다.
- `png`, `webp`, `svg`, custom icon이 렌더링됩니다.
- active/inactive style, red dot, animation, press callback이 동작합니다.
