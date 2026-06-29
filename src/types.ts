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

export type EdgeInsets =
  | number
  | {
      top?: number;
      right?: number;
      bottom?: number;
      left?: number;
      start?: number;
      end?: number;
      horizontal?: number;
      vertical?: number;
    };

export type CornerRadius =
  | number
  | {
      topLeft?: number;
      topRight?: number;
      bottomLeft?: number;
      bottomRight?: number;
      topStart?: number;
      topEnd?: number;
      bottomStart?: number;
      bottomEnd?: number;
    };

export type BottomTabRenderState = {
  active: boolean;
  color?: string;
  disabled?: boolean;
  index: number;
  item: BottomTabItem;
  size: number;
};

export type SvgLikeIconProps = {
  color?: string;
  fill?: string;
  height?: number | string;
  stroke?: string;
  style?: StyleProp<ViewStyle>;
  width?: number | string;
};

export type BottomTabIconSource =
  | {
      type: 'image';
      source: ImageSourcePropType;
    }
  | {
      type: 'svg';
      component: ComponentType<SvgLikeIconProps>;
    }
  | {
      type: 'custom';
      render: (state: BottomTabRenderState) => ReactNode;
    };

export type BottomTabTooltipCloseIconRenderState = {
  anchorIndex: number;
  anchorItem: BottomTabItem;
  color?: string;
  size: number;
  tooltip: BottomTabTooltipState;
};

export type BottomTabTooltipCloseIconSource =
  | {
      type: 'image';
      source: ImageSourcePropType;
    }
  | {
      type: 'svg';
      component: ComponentType<SvgLikeIconProps>;
    }
  | {
      type: 'custom';
      render: (state: BottomTabTooltipCloseIconRenderState) => ReactNode;
    };

export type BottomTabInteractionHandler = (
  item: BottomTabItem,
  index: number,
  event: GestureResponderEvent,
) => void;

export type BottomTabItem = {
  key: string;
  label?: string;
  icon?: BottomTabIconSource;
  activeIcon?: BottomTabIconSource;
  inactiveIcon?: BottomTabIconSource;
  iconSize?: number;
  iconStyle?: StyleProp<ImageStyle>;
  activeIconStyle?: StyleProp<ImageStyle>;
  inactiveIconStyle?: StyleProp<ImageStyle>;
  textStyle?: StyleProp<TextStyle>;
  activeTextStyle?: StyleProp<TextStyle>;
  inactiveTextStyle?: StyleProp<TextStyle>;
  itemStyle?: StyleProp<ViewStyle>;
  activeItemStyle?: StyleProp<ViewStyle>;
  inactiveItemStyle?: StyleProp<ViewStyle>;
  redDot?:
    | boolean
    | {
        color?: string;
        size?: number;
      };
  disabled?: boolean;
  accessibilityLabel?: string;
  testID?: string;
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
  onPress?: BottomTabInteractionHandler;
  onLongPress?: BottomTabInteractionHandler;
  onDoublePress?: BottomTabInteractionHandler;
};

export type BottomTabAnimationTarget = 'icon' | 'text' | 'both';

export type BottomTabAnimationPreset =
  | 'fade'
  | 'scale'
  | 'slideUp'
  | 'bounce'
  | {
      duration?: number;
      opacity?: number;
      scale?: number;
      translateY?: number;
    };

export type BottomTabAnimationConfig =
  | 'none'
  | {
      target?: BottomTabAnimationTarget;
      active?: BottomTabAnimationPreset;
      inactive?: BottomTabAnimationPreset;
    };

export type BottomTabTooltipAnimationPreset =
  | 'fade'
  | 'scale'
  | 'slideUp'
  | {
      duration?: number;
      opacity?: number;
      scale?: number;
      translateY?: number;
    };

export type BottomTabTooltipAnimationConfig =
  | 'none'
  | BottomTabTooltipAnimationPreset
  | {
      enter?: BottomTabTooltipAnimationPreset;
      exit?: BottomTabTooltipAnimationPreset;
    };

export type BottomTabTooltipState = {
  anchorKey: string;
  text: string;
  backgroundColor?: string;
  radius?: CornerRadius;
  gap?: number;
  margin?: EdgeInsets;
  edge?: {
    width?: number;
    height?: number;
    offsetX?: number;
    color?: string;
  };
  textStyle?: StyleProp<TextStyle>;
  highlightTextStyle?: StyleProp<TextStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  closeButton?:
    | boolean
    | {
        color?: string;
        icon?: BottomTabTooltipCloseIconSource;
        iconStyle?: StyleProp<ImageStyle>;
        size?: number;
        accessibilityLabel?: string;
      };
  autoCloseMs?: number;
  animation?: BottomTabTooltipAnimationConfig;
  testID?: string;
};

export type BottomTabTooltipCloseReason = 'closeButton' | 'autoClose';

export type BottomTabTooltipClosePayload = {
  anchorIndex: number;
  anchorItem: BottomTabItem;
  reason: BottomTabTooltipCloseReason;
  tooltip: BottomTabTooltipState;
};

export type BottomTabTooltipPressPayload = {
  anchorIndex: number;
  anchorItem: BottomTabItem;
  event: GestureResponderEvent;
  tooltip: BottomTabTooltipState;
};

export type BottomNavigationTabProps = {
  items: readonly BottomTabItem[];
  activeKey?: string;
  defaultActiveKey?: string;
  onChange?: (key: string, item: BottomTabItem, index: number) => void;
  iconTextGap?: number;
  iconSize?: number;
  padding?: EdgeInsets;
  margin?: EdgeInsets;
  radius?: CornerRadius;
  backgroundColor?: string;
  activeIconStyle?: StyleProp<ImageStyle>;
  inactiveIconStyle?: StyleProp<ImageStyle>;
  activeTextStyle?: StyleProp<TextStyle>;
  inactiveTextStyle?: StyleProp<TextStyle>;
  itemStyle?: StyleProp<ViewStyle>;
  activeItemStyle?: StyleProp<ViewStyle>;
  inactiveItemStyle?: StyleProp<ViewStyle>;
  animation?: BottomTabAnimationConfig;
  tooltip?: BottomTabTooltipState | null;
  onTooltipPress?: (payload: BottomTabTooltipPressPayload) => void;
  onTooltipCloseRequest?: (payload: BottomTabTooltipClosePayload) => void;
  doublePressDelay?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
};
