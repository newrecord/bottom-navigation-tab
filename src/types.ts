import type { ComponentType, ReactNode } from 'react';
import type {
  GestureResponderEvent,
  ImageSourcePropType,
  ImageStyle,
  PressableProps,
  StyleProp,
  TextStyle,
  ViewStyle,
} from 'react-native';

/**
 * padding, margin, tooltip margin처럼 방향 값을 받는 공통 입력 타입입니다.
 *
 * 숫자를 넘기면 모든 방향에 같은 값이 적용됩니다. object를 넘기면 React Native의
 * physical 방향(`top`, `right`, `bottom`, `left`)과 logical 방향(`start`, `end`)을
 * 함께 사용할 수 있습니다.
 *
 * @example
 * ```tsx
 * <BottomNavigationTab padding={{ horizontal: 16, bottom: 10 }} />
 * ```
 */
export type EdgeInsets =
  | number
  | {
      /** 위쪽 간격입니다. */
      top?: number;
      /** 오른쪽 간격입니다. */
      right?: number;
      /** 아래쪽 간격입니다. */
      bottom?: number;
      /** 왼쪽 간격입니다. */
      left?: number;
      /** LTR에서는 left, RTL에서는 right 방향의 logical 간격입니다. */
      start?: number;
      /** LTR에서는 right, RTL에서는 left 방향의 logical 간격입니다. */
      end?: number;
      /** 좌우 공통 간격입니다. */
      horizontal?: number;
      /** 상하 공통 간격입니다. */
      vertical?: number;
    };

/**
 * Bottom navigation bar 또는 tooltip body의 corner radius 입력 타입입니다.
 *
 * 숫자를 넘기면 모든 corner에 같은 radius가 적용됩니다. object를 넘기면 physical
 * corner와 logical corner를 각각 지정할 수 있습니다.
 */
export type CornerRadius =
  | number
  | {
      /** 왼쪽 위 corner radius입니다. */
      topLeft?: number;
      /** 오른쪽 위 corner radius입니다. */
      topRight?: number;
      /** 왼쪽 아래 corner radius입니다. */
      bottomLeft?: number;
      /** 오른쪽 아래 corner radius입니다. */
      bottomRight?: number;
      /** 시작 방향 위쪽 logical corner radius입니다. */
      topStart?: number;
      /** 끝 방향 위쪽 logical corner radius입니다. */
      topEnd?: number;
      /** 시작 방향 아래쪽 logical corner radius입니다. */
      bottomStart?: number;
      /** 끝 방향 아래쪽 logical corner radius입니다. */
      bottomEnd?: number;
    };

/**
 * icon custom renderer에 전달되는 현재 tab item의 렌더링 상태입니다.
 */
export type BottomTabRenderState = {
  /** 현재 item이 active 상태인지 여부입니다. */
  active: boolean;
  /** active/inactive image icon style의 `tintColor`에서 추출한 색상입니다. */
  color?: string;
  /** 현재 item의 disabled 여부입니다. */
  disabled?: boolean;
  /** 현재 item의 index입니다. */
  index: number;
  /** 현재 렌더링 중인 원본 item 객체입니다. */
  item: BottomTabItem;
  /** item별 `iconSize` 또는 parent `iconSize`로 계산된 icon 크기입니다. */
  size: number;
};

/**
 * `react-native-svg` icon component가 받을 수 있는 최소 prop 계약입니다.
 */
export type SvgLikeIconProps = {
  /** icon 색상입니다. */
  color?: string;
  /** SVG fill 색상입니다. 기본 icon 렌더링에서는 `none`으로 전달됩니다. */
  fill?: string;
  /** SVG 높이입니다. */
  height?: number | string;
  /** SVG stroke 색상입니다. */
  stroke?: string;
  /** SVG root style입니다. */
  style?: StyleProp<ViewStyle>;
  /** SVG 너비입니다. */
  width?: number | string;
};

/**
 * tab item icon 입력입니다.
 *
 * image는 PNG/WebP/remote image 등 React Native `ImageSourcePropType`을 사용합니다.
 * SVG는 `react-native-svg` compatible component를 넘깁니다. custom은 design system
 * icon처럼 직접 렌더링해야 할 때 사용합니다.
 */
export type BottomTabIconSource =
  | {
      /** React Native Image로 렌더링합니다. */
      type: 'image';
      /** `require(...)` 또는 `{ uri }` 형태의 image source입니다. */
      source: ImageSourcePropType;
    }
  | {
      /** SVG component로 렌더링합니다. */
      type: 'svg';
      /** `SvgLikeIconProps`를 받을 수 있는 SVG component입니다. */
      component: ComponentType<SvgLikeIconProps>;
    }
  | {
      /** 사용자 정의 renderer로 렌더링합니다. */
      type: 'custom';
      /** 현재 tab 상태를 받아 React node를 반환합니다. */
      render: (state: BottomTabRenderState) => ReactNode;
    };

/**
 * tooltip close icon custom renderer에 전달되는 상태입니다.
 */
export type BottomTabTooltipCloseIconRenderState = {
  /** tooltip이 연결된 anchor item의 index입니다. */
  anchorIndex: number;
  /** tooltip이 연결된 anchor item 객체입니다. */
  anchorItem: BottomTabItem;
  /** close icon 색상입니다. */
  color?: string;
  /** close icon 크기입니다. */
  size: number;
  /** 현재 렌더링 중인 tooltip state입니다. */
  tooltip: BottomTabTooltipState;
};

/**
 * tooltip close button의 icon 입력입니다.
 */
export type BottomTabTooltipCloseIconSource =
  | {
      /** React Native Image로 close icon을 렌더링합니다. */
      type: 'image';
      /** `require(...)` 또는 `{ uri }` 형태의 image source입니다. */
      source: ImageSourcePropType;
    }
  | {
      /** SVG component로 close icon을 렌더링합니다. */
      type: 'svg';
      /** `SvgLikeIconProps`를 받을 수 있는 SVG component입니다. */
      component: ComponentType<SvgLikeIconProps>;
    }
  | {
      /** 사용자 정의 renderer로 close icon을 렌더링합니다. */
      type: 'custom';
      /** anchor와 tooltip 정보를 받아 React node를 반환합니다. */
      render: (state: BottomTabTooltipCloseIconRenderState) => ReactNode;
    };

/**
 * tab item interaction callback의 공통 시그니처입니다.
 */
export type BottomTabInteractionHandler = (
  /** interaction이 발생한 item입니다. */
  item: BottomTabItem,
  /** interaction이 발생한 item index입니다. */
  index: number,
  /** React Native gesture event입니다. */
  event: GestureResponderEvent,
) => void;

/**
 * bottom navigation에 표시되는 tab item 하나의 public 계약입니다.
 */
export type BottomTabItem = {
  /** item을 식별하는 stable key입니다. `activeKey`와 tooltip `anchorKey`가 이 값과 매칭됩니다. */
  key: string;
  /** item label입니다. 없으면 icon only item으로 사용할 수 있습니다. */
  label?: string;
  /** active/inactive 공통 icon입니다. */
  icon?: BottomTabIconSource;
  /** active 상태에서 우선 사용하는 icon입니다. */
  activeIcon?: BottomTabIconSource;
  /** inactive 상태에서 우선 사용하는 icon입니다. */
  inactiveIcon?: BottomTabIconSource;
  /** 이 item에만 적용되는 icon size입니다. */
  iconSize?: number;
  /** image icon에 항상 적용되는 style입니다. SVG/custom icon에는 직접 적용되지 않습니다. */
  iconStyle?: StyleProp<ImageStyle>;
  /** active image icon style입니다. */
  activeIconStyle?: StyleProp<ImageStyle>;
  /** inactive image icon style입니다. */
  inactiveIconStyle?: StyleProp<ImageStyle>;
  /** label에 항상 적용되는 text style입니다. */
  textStyle?: StyleProp<TextStyle>;
  /** active label text style입니다. */
  activeTextStyle?: StyleProp<TextStyle>;
  /** inactive label text style입니다. */
  inactiveTextStyle?: StyleProp<TextStyle>;
  /** item Pressable에 항상 적용되는 style입니다. */
  itemStyle?: StyleProp<ViewStyle>;
  /** active item Pressable style입니다. */
  activeItemStyle?: StyleProp<ViewStyle>;
  /** inactive item Pressable style입니다. */
  inactiveItemStyle?: StyleProp<ViewStyle>;
  /**
   * item 우상단에 표시되는 red dot입니다.
   *
   * `true`이면 기본값 `color='#FF3B30'`, `size=8`을 사용합니다.
   */
  redDot?:
    | boolean
    | {
        /** red dot 색상입니다. */
        color?: string;
        /** red dot 지름입니다. */
        size?: number;
      };
  /** true이면 press, long press, double press, selection change가 동작하지 않습니다. */
  disabled?: boolean;
  /** item accessibility label입니다. 없으면 `label`을 사용합니다. */
  accessibilityLabel?: string;
  /** item Pressable test id입니다. */
  testID?: string;
  /**
   * 내부에서 제어하는 prop을 제외하고 Pressable에 전달할 추가 prop입니다.
   *
   * `onPress`, `onLongPress`, `style`, accessibility state 등은 component가 일관성을 위해
   * 직접 제어합니다.
   */
  pressableProps?: Omit<
    PressableProps,
    | 'accessibilityLabel'
    | 'accessibilityRole'
    | 'accessibilityState'
    | 'children'
    | 'disabled'
    | 'onLongPress'
    | 'onPress'
    | 'style'
    | 'testID'
  >;
  /** item press callback입니다. selection 여부와 무관하게 press 시 호출됩니다. */
  onPress?: BottomTabInteractionHandler;
  /** item long press callback입니다. */
  onLongPress?: BottomTabInteractionHandler;
  /** 같은 item을 `doublePressDelay` 안에 다시 눌렀을 때 호출됩니다. */
  onDoublePress?: BottomTabInteractionHandler;
};

/**
 * tab selection animation을 적용할 대상입니다.
 */
export type BottomTabAnimationTarget = 'icon' | 'text' | 'both';

/**
 * tab active/inactive 상태 변화에 사용할 animation preset 또는 custom motion입니다.
 */
export type BottomTabAnimationPreset =
  | 'fade'
  | 'scale'
  | 'slideUp'
  | 'bounce'
  | {
      /** animation duration입니다. ms 단위입니다. */
      duration?: number;
      /** 목표 opacity입니다. */
      opacity?: number;
      /** 목표 scale입니다. */
      scale?: number;
      /** 목표 translateY입니다. */
      translateY?: number;
    };

/**
 * tab selection animation 설정입니다.
 *
 * `'none'`이면 animation을 사용하지 않습니다. object를 넘기면 active/inactive 상태별
 * preset과 적용 대상을 지정할 수 있습니다.
 */
export type BottomTabAnimationConfig =
  | 'none'
  | {
      /** animation 적용 대상입니다. 기본값은 `'both'`입니다. */
      target?: BottomTabAnimationTarget;
      /** active 상태로 바뀔 때 적용할 animation입니다. */
      active?: BottomTabAnimationPreset;
      /** inactive 상태로 바뀔 때 적용할 animation입니다. */
      inactive?: BottomTabAnimationPreset;
    };

/**
 * tooltip enter/exit에 사용할 animation preset 또는 custom hidden motion입니다.
 */
export type BottomTabTooltipAnimationPreset =
  | 'fade'
  | 'scale'
  | 'slideUp'
  | {
      /** animation duration입니다. ms 단위입니다. */
      duration?: number;
      /** hidden 상태 opacity입니다. */
      opacity?: number;
      /** hidden 상태 scale입니다. */
      scale?: number;
      /** hidden 상태 translateY입니다. */
      translateY?: number;
    };

/**
 * tooltip animation 설정입니다.
 *
 * preset을 바로 넘기면 enter와 exit에 같은 motion 계열을 사용합니다. object를 넘기면
 * enter/exit를 각각 다르게 지정할 수 있습니다.
 */
export type BottomTabTooltipAnimationConfig =
  | 'none'
  | BottomTabTooltipAnimationPreset
  | {
      /** tooltip이 새 lifecycle로 노출될 때의 animation입니다. */
      enter?: BottomTabTooltipAnimationPreset;
      /** tooltip이 `null`로 바뀌어 사라질 때의 animation입니다. */
      exit?: BottomTabTooltipAnimationPreset;
    };

/**
 * controlled tooltip state입니다.
 *
 * Tooltip은 component가 직접 닫지 않습니다. close button 또는 auto close 조건이 발생하면
 * `onTooltipCloseRequest`를 호출하고, 실제 숨김 처리는 parent가 `tooltip={null}`로 반영합니다.
 */
export type BottomTabTooltipState = {
  /**
   * tooltip lifecycle을 명시적으로 구분하는 optional id입니다.
   *
   * 같은 `id`, `anchorKey`, `text`이면 parent rerender로 객체 reference가 바뀌어도 enter
   * animation과 auto close timer를 재시작하지 않습니다.
   */
  id?: string | number;
  /** tooltip이 가리킬 tab item key입니다. */
  anchorKey: string;
  /** tooltip text입니다. `{{강조}}` 문법을 지원합니다. */
  text: string;
  /** tooltip body background color입니다. 기본값은 `#111827`입니다. */
  backgroundColor?: string;
  /** tooltip body corner radius입니다. 기본값은 `12`입니다. */
  radius?: CornerRadius;
  /** tooltip edge 끝과 navigation bar 사이 거리입니다. 기본값은 `0`입니다. */
  gap?: number;
  /** tooltip body가 container 좌우 가장자리에서 떨어질 최소 거리입니다. 기본값은 좌우 `4`입니다. */
  margin?: EdgeInsets;
  /** 말풍선 edge 설정입니다. */
  edge?: {
    /** edge 너비입니다. 기본값은 `14`입니다. */
    width?: number;
    /** edge 높이입니다. 기본값은 `8`입니다. */
    height?: number;
    /** anchor center 기준 edge의 의도적 좌우 이동값입니다. 기본값은 `0`입니다. */
    offsetX?: number;
    /** edge 색상입니다. 없으면 `backgroundColor`를 사용합니다. */
    color?: string;
  };
  /** 일반 tooltip text style입니다. */
  textStyle?: StyleProp<TextStyle>;
  /** `{{}}` 안의 강조 text style입니다. */
  highlightTextStyle?: StyleProp<TextStyle>;
  /** tooltip body 추가 style입니다. 안전 `maxWidth`가 이 style 뒤에 최종 적용됩니다. */
  contentStyle?: StyleProp<ViewStyle>;
  /**
   * tooltip 우측 close button 설정입니다.
   *
   * `true`이면 기본 X icon을 사용합니다. object를 넘기면 색상, icon, 크기, accessibility label을
   * 직접 지정할 수 있습니다.
   */
  closeButton?:
    | boolean
    | {
        /** close icon 색상입니다. 기본값은 `#FFFFFF`입니다. */
        color?: string;
        /** 기본 X icon 대신 사용할 icon입니다. */
        icon?: BottomTabTooltipCloseIconSource;
        /** image close icon style입니다. */
        iconStyle?: StyleProp<ImageStyle>;
        /** close icon 크기입니다. 기본값은 `14`입니다. */
        size?: number;
        /** close button accessibility label입니다. 기본값은 `Close tooltip`입니다. */
        accessibilityLabel?: string;
      };
  /** 지정 시간 후 `onTooltipCloseRequest`를 호출합니다. ms 단위입니다. */
  autoCloseMs?: number;
  /** tooltip enter/exit animation입니다. 기본값은 animation 없음입니다. */
  animation?: BottomTabTooltipAnimationConfig;
  /** tooltip body test id입니다. */
  testID?: string;
};

/**
 * tooltip close request가 발생한 이유입니다.
 */
export type BottomTabTooltipCloseReason = 'closeButton' | 'autoClose';

/**
 * tooltip close request callback payload입니다.
 */
export type BottomTabTooltipClosePayload = {
  /** tooltip anchor item의 index입니다. */
  anchorIndex: number;
  /** tooltip anchor item 객체입니다. */
  anchorItem: BottomTabItem;
  /** close request 이유입니다. */
  reason: BottomTabTooltipCloseReason;
  /** close request가 발생한 tooltip state입니다. */
  tooltip: BottomTabTooltipState;
};

/**
 * tooltip press callback payload입니다.
 */
export type BottomTabTooltipPressPayload = {
  /** tooltip anchor item의 index입니다. */
  anchorIndex: number;
  /** tooltip anchor item 객체입니다. */
  anchorItem: BottomTabItem;
  /** React Native gesture event입니다. */
  event: GestureResponderEvent;
  /** press가 발생한 tooltip state입니다. */
  tooltip: BottomTabTooltipState;
};

/**
 * `BottomNavigationTab` component prop 계약입니다.
 */
export type BottomNavigationTabProps = {
  /** 1개 이상 5개 이하의 tab item 목록입니다. */
  items: readonly BottomTabItem[];
  /** controlled active key입니다. 있으면 내부 state보다 우선합니다. */
  activeKey?: string;
  /** uncontrolled 모드의 초기 active key입니다. 없으면 첫 번째 item key를 사용합니다. */
  defaultActiveKey?: string;
  /** active item이 다른 key로 바뀔 때 호출됩니다. */
  onChange?: (key: string, item: BottomTabItem, index: number) => void;
  /** 모든 item에 공통 적용되는 icon/text 간격입니다. 기본값은 `4`입니다. */
  iconTextGap?: number;
  /** item별 `iconSize`가 없을 때 사용할 기본 icon size입니다. 기본값은 `24`입니다. */
  iconSize?: number;
  /** bar container padding입니다. */
  padding?: EdgeInsets;
  /** root wrapper margin입니다. tooltip overflow는 잘리지 않도록 root에서 관리합니다. */
  margin?: EdgeInsets;
  /** bar container corner radius입니다. */
  radius?: CornerRadius;
  /** bar container background color입니다. 기본값은 `#FFFFFF`입니다. */
  backgroundColor?: string;
  /** 모든 active image icon에 적용되는 style입니다. */
  activeIconStyle?: StyleProp<ImageStyle>;
  /** 모든 inactive image icon에 적용되는 style입니다. */
  inactiveIconStyle?: StyleProp<ImageStyle>;
  /** 모든 active label에 적용되는 style입니다. */
  activeTextStyle?: StyleProp<TextStyle>;
  /** 모든 inactive label에 적용되는 style입니다. */
  inactiveTextStyle?: StyleProp<TextStyle>;
  /** 모든 item Pressable에 적용되는 style입니다. */
  itemStyle?: StyleProp<ViewStyle>;
  /** 모든 active item Pressable에 적용되는 style입니다. */
  activeItemStyle?: StyleProp<ViewStyle>;
  /** 모든 inactive item Pressable에 적용되는 style입니다. */
  inactiveItemStyle?: StyleProp<ViewStyle>;
  /** tab active/inactive transition animation입니다. 기본값은 `'none'`입니다. */
  animation?: BottomTabAnimationConfig;
  /** controlled tooltip state입니다. `null`이면 tooltip을 표시하지 않습니다. */
  tooltip?: BottomTabTooltipState | null;
  /** tooltip body press callback입니다. */
  onTooltipPress?: (payload: BottomTabTooltipPressPayload) => void;
  /** tooltip close button 또는 auto close 요청 callback입니다. */
  onTooltipCloseRequest?: (payload: BottomTabTooltipClosePayload) => void;
  /** double press를 판정할 시간입니다. 기본값은 `300`ms입니다. */
  doublePressDelay?: number;
  /** bar container에 추가 적용되는 style입니다. */
  style?: StyleProp<ViewStyle>;
  /** bar container test id입니다. */
  testID?: string;
  /** tablist accessibility label입니다. */
  accessibilityLabel?: string;
};
