# Bottom Navigation Tab API Reference

이 문서는 `react-native-bottom-navigation-tab`의 public API와 핵심 구현 규칙을 정리합니다. 사용 흐름 중심 설명은 [사용 가이드](./USAGE.md)를 확인하세요.

## Export

| Export | Type | 설명 |
| --- | --- | --- |
| `BottomNavigationTab` | React component | bottom navigation bar와 controlled tooltip을 렌더링합니다. |
| `BottomNavigationTabProps` | type | `BottomNavigationTab`의 prop 계약입니다. |
| `BottomTabItem` | type | tab item 하나의 표시, 상태, callback 계약입니다. |
| `BottomTabIconSource` | type | image, SVG, custom icon 입력입니다. |
| `BottomTabTooltipState` | type | controlled tooltip의 content, style, lifecycle 옵션입니다. |
| `BottomTabTooltipPressPayload` | type | tooltip press callback payload입니다. |
| `BottomTabTooltipClosePayload` | type | tooltip close request callback payload입니다. |
| `EdgeInsets` | type | margin/padding 계열 입력입니다. |
| `CornerRadius` | type | corner radius 계열 입력입니다. |

## BottomNavigationTabProps

| Prop | Type | Required | Default | 설명 |
| --- | --- | --- | --- | --- |
| `items` | `readonly BottomTabItem[]` | yes | 없음 | 1개 이상 5개 이하의 tab item입니다. |
| `activeKey` | `string` | no | 없음 | controlled active key입니다. 있으면 내부 상태보다 우선합니다. |
| `defaultActiveKey` | `string` | no | 첫 번째 item key | uncontrolled 초기 active key입니다. |
| `onChange` | `(key, item, index) => void` | no | 없음 | active item이 다른 key로 변경될 때 호출됩니다. |
| `iconTextGap` | `number` | no | `4` | icon과 text 사이 공통 세로 간격입니다. |
| `iconSize` | `number` | no | `24` | item별 `iconSize`가 없을 때 사용하는 icon size입니다. |
| `padding` | `EdgeInsets` | no | 없음 | bar container padding입니다. |
| `margin` | `EdgeInsets` | no | 없음 | root wrapper margin입니다. tooltip overflow는 유지됩니다. |
| `radius` | `CornerRadius` | no | 없음 | bar container corner radius입니다. |
| `backgroundColor` | `string` | no | `#FFFFFF` | bar container background color입니다. |
| `activeIconStyle` | `StyleProp<ImageStyle>` | no | `{ opacity: 1 }` | active image icon에 적용되는 global style입니다. |
| `inactiveIconStyle` | `StyleProp<ImageStyle>` | no | `{ opacity: 0.7 }` | inactive image icon에 적용되는 global style입니다. |
| `activeTextStyle` | `StyleProp<TextStyle>` | no | `{ opacity: 1 }` | active label에 적용되는 global style입니다. |
| `inactiveTextStyle` | `StyleProp<TextStyle>` | no | `{ opacity: 0.7 }` | inactive label에 적용되는 global style입니다. |
| `itemStyle` | `StyleProp<ViewStyle>` | no | 없음 | 모든 item pressable에 적용되는 style입니다. |
| `activeItemStyle` | `StyleProp<ViewStyle>` | no | 없음 | active item pressable에 적용되는 style입니다. |
| `inactiveItemStyle` | `StyleProp<ViewStyle>` | no | 없음 | inactive item pressable에 적용되는 style입니다. |
| `animation` | `BottomTabAnimationConfig` | no | `'none'` | tab active/inactive transition animation입니다. |
| `tooltip` | `BottomTabTooltipState \| null` | no | `null` | controlled tooltip state입니다. `null`이면 렌더링하지 않습니다. |
| `onTooltipPress` | `(payload) => void` | no | 없음 | tooltip body press callback입니다. |
| `onTooltipCloseRequest` | `(payload) => void` | no | 없음 | close button 또는 auto close 요청 callback입니다. |
| `doublePressDelay` | `number` | no | `300` | double press 판정 시간입니다. ms 단위입니다. |
| `style` | `StyleProp<ViewStyle>` | no | 없음 | bar container에 추가 적용되는 style입니다. |
| `testID` | `string` | no | 없음 | bar container test id입니다. |
| `accessibilityLabel` | `string` | no | 없음 | tablist accessibility label입니다. |

## BottomTabItem

| Field | Type | Required | Default | 설명 |
| --- | --- | --- | --- | --- |
| `key` | `string` | yes | 없음 | item의 stable id입니다. `activeKey`, `anchorKey`와 매칭됩니다. |
| `label` | `string` | no | 없음 | tab text입니다. |
| `icon` | `BottomTabIconSource` | no | 없음 | active/inactive 공통 icon입니다. |
| `activeIcon` | `BottomTabIconSource` | no | 없음 | active 상태 전용 icon입니다. |
| `inactiveIcon` | `BottomTabIconSource` | no | 없음 | inactive 상태 전용 icon입니다. |
| `iconSize` | `number` | no | parent `iconSize` | item 전용 icon size입니다. |
| `iconStyle` | `StyleProp<ImageStyle>` | no | 없음 | image icon 공통 style입니다. |
| `activeIconStyle` | `StyleProp<ImageStyle>` | no | 없음 | active image icon style입니다. |
| `inactiveIconStyle` | `StyleProp<ImageStyle>` | no | 없음 | inactive image icon style입니다. |
| `textStyle` | `StyleProp<TextStyle>` | no | 없음 | label 공통 style입니다. |
| `activeTextStyle` | `StyleProp<TextStyle>` | no | 없음 | active label style입니다. |
| `inactiveTextStyle` | `StyleProp<TextStyle>` | no | 없음 | inactive label style입니다. |
| `itemStyle` | `StyleProp<ViewStyle>` | no | 없음 | item pressable 공통 style입니다. |
| `activeItemStyle` | `StyleProp<ViewStyle>` | no | 없음 | active item pressable style입니다. |
| `inactiveItemStyle` | `StyleProp<ViewStyle>` | no | 없음 | inactive item pressable style입니다. |
| `redDot` | `boolean \| { color?: string; size?: number }` | no | 없음 | item 우상단 red dot입니다. `true` 기본값은 `#FF3B30`, `8`입니다. |
| `disabled` | `boolean` | no | `false` | true이면 interaction과 selection change를 막습니다. |
| `accessibilityLabel` | `string` | no | `label` | tab accessibility label입니다. |
| `testID` | `string` | no | 없음 | item test id입니다. |
| `pressableProps` | `Omit<PressableProps, ...>` | no | 없음 | 내부 제어 prop을 제외한 Pressable prop override입니다. |
| `onPress` | `BottomTabInteractionHandler` | no | 없음 | item press callback입니다. |
| `onLongPress` | `BottomTabInteractionHandler` | no | 없음 | item long press callback입니다. |
| `onDoublePress` | `BottomTabInteractionHandler` | no | 없음 | `doublePressDelay` 안에 같은 item을 다시 누르면 호출됩니다. |

Icon fallback:
- active: `activeIcon` -> `icon` -> `inactiveIcon`
- inactive: `inactiveIcon` -> `icon` -> `activeIcon`

## Icon Types

| Type | Shape | 설명 |
| --- | --- | --- |
| image | `{ type: 'image', source }` | PNG, WebP, remote image 등 `ImageSourcePropType`을 사용합니다. |
| svg | `{ type: 'svg', component }` | `react-native-svg` compatible component입니다. |
| custom | `{ type: 'custom', render }` | design system icon 등 직접 렌더링할 때 사용합니다. |

`custom.render`에는 `BottomTabRenderState`가 전달됩니다.

| Field | 설명 |
| --- | --- |
| `active` | 현재 active 여부입니다. |
| `color` | active/inactive icon style에서 추출한 `tintColor`입니다. |
| `disabled` | item disabled 여부입니다. |
| `index` | item index입니다. |
| `item` | 원본 `BottomTabItem`입니다. |
| `size` | resolved icon size입니다. |

## Tooltip

| Field | Type | Required | Default | 설명 |
| --- | --- | --- | --- | --- |
| `id` | `string \| number` | no | 없음 | lifecycle 재시작을 명시하는 optional id입니다. |
| `anchorKey` | `string` | yes | 없음 | tooltip이 가리킬 tab item key입니다. |
| `text` | `string` | yes | 없음 | tooltip text입니다. `{{}}` highlight 문법을 지원합니다. |
| `backgroundColor` | `string` | no | `#111827` | body background color입니다. |
| `radius` | `CornerRadius` | no | `12` | body corner radius입니다. |
| `gap` | `number` | no | `0` | edge 끝과 bar 사이 거리입니다. |
| `margin` | `EdgeInsets` | no | `4` left/right | body가 container 가장자리에서 떨어질 최소 거리입니다. |
| `edge.width` | `number` | no | `14` | 말풍선 edge 너비입니다. |
| `edge.height` | `number` | no | `8` | 말풍선 edge 높이입니다. |
| `edge.offsetX` | `number` | no | `0` | anchor center 기준 edge 이동값입니다. |
| `edge.color` | `string` | no | `backgroundColor` | edge color입니다. |
| `textStyle` | `StyleProp<TextStyle>` | no | white, 13, 700 | 일반 text style입니다. |
| `highlightTextStyle` | `StyleProp<TextStyle>` | no | yellow, 900 | `{{}}` highlight text style입니다. |
| `contentStyle` | `StyleProp<ViewStyle>` | no | 없음 | body 추가 style입니다. safe `maxWidth`가 마지막에 적용됩니다. |
| `closeButton` | `boolean \| object` | no | `false` | close button 표시 여부와 icon 설정입니다. |
| `autoCloseMs` | `number` | no | 없음 | 지정 시간 후 close request를 보냅니다. |
| `animation` | `BottomTabTooltipAnimationConfig` | no | `'none'` | tooltip enter/exit animation입니다. |
| `testID` | `string` | no | 없음 | tooltip body test id입니다. |

Tooltip close button object:

| Field | Type | Default | 설명 |
| --- | --- | --- | --- |
| `color` | `string` | `#FFFFFF` | 기본 icon, SVG icon, custom render state에 전달되는 색상입니다. |
| `icon` | `BottomTabTooltipCloseIconSource` | 기본 X icon | close icon source입니다. image, SVG, custom을 지원합니다. |
| `iconStyle` | `StyleProp<ImageStyle>` | 없음 | image close icon style입니다. `tintColor`가 있으면 `color`보다 우선합니다. |
| `size` | `number` | `14` | close icon touch area 크기입니다. |
| `accessibilityLabel` | `string` | `Close tooltip` | close button accessibility label입니다. |

Tooltip lifecycle:
- `tooltip=null`이면 렌더링하지 않습니다.
- `id`, `anchorKey`, `text`가 같은 tooltip rerender는 같은 lifecycle로 처리합니다.
- 같은 lifecycle에서는 enter animation, layout reset, auto close timer를 재시작하지 않습니다.
- `id`, `anchorKey`, `text` 중 하나가 바뀌면 새 tooltip으로 처리합니다.
- close button과 auto close는 `onTooltipCloseRequest`만 호출합니다. 실제 닫힘은 parent가 `tooltip=null`로 처리합니다.

Tooltip placement:
- 기본 위치는 anchor tab item 상단 중앙입니다.
- body는 navigation container 좌우 밖으로 나가지 않도록 clamp됩니다.
- edge는 body clamp와 무관하게 anchor center를 가리키도록 계산됩니다.
- margin이 과도하게 크면 최소 body width를 보장하는 범위로 자동 보정됩니다.

Tooltip text parser:
- `{{5만원}}할인(추가{{10%}}할인)`은 highlight `5만원`, `10%`와 일반 segment로 분리됩니다.
- 닫히지 않은 `{{`, 먼저 등장한 `}}`, 비어 있는 `{{}}`, 중첩된 `{{`는 broken syntax로 보고 전체 text를 일반 segment로 렌더링합니다.

## Animation

Tab animation:

| Preset | 설명 |
| --- | --- |
| `fade` | opacity를 중심으로 상태 전환합니다. |
| `scale` | active 상태에서 icon/text를 살짝 키웁니다. |
| `slideUp` | active 상태에서 위로 살짝 이동합니다. |
| `bounce` | active 상태에서 sequence scale animation을 사용합니다. |
| custom object | `duration`, `opacity`, `scale`, `translateY`를 직접 지정합니다. |

Tooltip animation:

| Preset | 설명 |
| --- | --- |
| `fade` | opacity enter/exit입니다. |
| `scale` | opacity와 scale을 함께 사용합니다. |
| `slideUp` | 아래에서 올라오는 느낌의 translateY를 사용합니다. |
| custom object | hidden motion의 `duration`, `opacity`, `scale`, `translateY`를 지정합니다. |

## EdgeInsets / CornerRadius

`EdgeInsets`:
- `number`: 모든 방향에 같은 값을 적용합니다.
- object: `top`, `right`, `bottom`, `left`, `start`, `end`, `horizontal`, `vertical`을 지원합니다.
- tooltip `margin` 계산에는 좌우 계열 값만 사용됩니다.

`CornerRadius`:
- `number`: 모든 corner에 같은 radius를 적용합니다.
- object: physical corner와 logical corner를 모두 지원합니다.

## AI 구현 체크리스트

- `items`는 렌더 전 validation합니다. 0개 또는 6개 이상은 error입니다.
- selection은 controlled/uncontrolled를 분리합니다. `activeKey !== undefined`이면 parent state를 절대 내부에서 덮어쓰지 않습니다.
- style precedence는 default -> global -> item common -> item state 순서입니다.
- image icon style에서 `tintColor`를 분리할 때 caller style object를 mutate하지 않습니다.
- tooltip root와 bar container는 분리하고, root는 `overflow: 'visible'`을 유지합니다.
- tooltip auto close timer는 lifecycle key 기준으로 관리합니다. inline object rerender만으로 재시작하지 않습니다.
- tooltip body style array에서 safe `maxWidth`는 `contentStyle` 뒤에 위치해야 합니다.
- edge 위치 검증은 `anchorCenterX === placement.left + placement.edgeLeft + edgeWidth / 2 - edgeOffsetX` 관계를 기준으로 합니다.
- broken highlight text는 throw하지 않고 전체 text를 일반 segment로 렌더링합니다.

## Do / Don't

Do:
- navigation과 연결할 때는 `activeKey`와 `onChange`를 함께 사용하세요.
- icon only item에는 `accessibilityLabel`을 지정하세요.
- tooltip을 닫을 때는 `onTooltipCloseRequest`에서 parent state를 `null`로 바꾸세요.
- 같은 tooltip을 다시 시작해야 하면 `tooltip.id`를 바꾸세요.

Don't:
- `items`에 6개 이상을 넣지 마세요.
- tooltip close request callback 안에서 component가 자동으로 닫힌다고 가정하지 마세요.
- `edge.offsetX`를 일반 위치 보정용으로 남용하지 마세요. 기본값은 anchor center를 정확히 가리킵니다.
- parent container에 `overflow: 'hidden'`을 두고 tooltip overflow가 보이길 기대하지 마세요.
