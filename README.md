# React Native Bottom Navigation Tab

Expo와 React Native 앱에서 사용할 수 있는 controlled Bottom Navigation Tab component입니다.

- 최대 5개의 tab item
- image, SVG, custom render icon
- active/inactive style, red dot, tab animation
- controlled promotion tooltip
- press, long press, double press callback

## 설치

```bash
npm install react-native-bottom-navigation-tab
```

SVG icon을 사용하는 경우 Expo SDK에 맞는 `react-native-svg`를 설치합니다.

```bash
npx expo install react-native-svg
```

## Minimal Example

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
            key: 'profile',
            label: 'Profile',
            icon: {
              type: 'image',
              source: require('./assets/profile.webp'),
            },
          },
        ]}
      />
    </View>
  );
}
```

## 문서

- [사용 가이드](./docs/USAGE.md)
- [API Reference](./docs/API_REFERENCE.md)

## Example App

```bash
cd example
npm install
npx expo start
```
