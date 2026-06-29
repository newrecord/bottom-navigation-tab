import React, { useCallback, useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
  type ImageStyle,
  type LayoutChangeEvent,
  type LayoutRectangle,
  type StyleProp,
} from 'react-native';
import { useTabAnimation } from './hooks/useTabAnimation';
import { TabIcon } from './TabIcon';
import type {
  BottomNavigationTabProps,
  BottomTabAnimationConfig,
  BottomTabIconSource,
  BottomTabItem,
} from './types';
import {
  DEFAULT_ACTIVE_ICON_STYLE,
  DEFAULT_ACTIVE_TEXT_STYLE,
  DEFAULT_INACTIVE_ICON_STYLE,
  DEFAULT_INACTIVE_TEXT_STYLE,
} from './utils/style';

type BottomNavigationItemProps = {
  /** 현재 item의 active 여부입니다. */
  active: boolean;
  /** tab 상태 변화 animation 설정입니다. */
  animation?: BottomTabAnimationConfig;
  /** double press 판정 시간입니다. */
  doublePressDelay: number;
  /** parent에서 내려온 global style 묶음입니다. */
  globalStyles: Pick<
    BottomNavigationTabProps,
    | 'activeIconStyle'
    | 'activeItemStyle'
    | 'activeTextStyle'
    | 'inactiveIconStyle'
    | 'inactiveItemStyle'
    | 'inactiveTextStyle'
    | 'itemStyle'
  >;
  /** 기본 icon size입니다. */
  iconSize: number;
  /** icon과 label 사이 세로 간격입니다. */
  iconTextGap: number;
  /** item index입니다. */
  index: number;
  /** 렌더링할 tab item입니다. */
  item: BottomTabItem;
  /** tooltip anchor 계산을 위해 item layout을 parent에 전달합니다. */
  onLayout?: (key: string, index: number, layout: LayoutRectangle) => void;
  /** item selection을 parent에 위임합니다. */
  onSelect: (
    item: BottomTabItem,
    index: number,
    event: GestureResponderEvent,
  ) => void;
};

/**
 * tab item 하나를 Pressable로 렌더링하고 press/long press/double press를 처리합니다.
 *
 * @remarks
 * `onChange`는 parent인 `BottomNavigationTab`에서 처리하고, item 고유 callback은 여기에서
 * 호출합니다. disabled item은 모든 interaction과 selection change를 막습니다.
 */
export function BottomNavigationItem({
  active,
  animation,
  doublePressDelay,
  globalStyles,
  iconSize,
  iconTextGap,
  index,
  item,
  onLayout,
  onSelect,
}: BottomNavigationItemProps) {
  const lastPressAtRef = useRef(0);
  const animatedStyle = useTabAnimation(active, animation);
  const animationTarget = typeof animation === 'object' ? animation.target ?? 'both' : 'both';
  const resolvedIcon = resolveIcon(item, active);
  const resolvedIconSize = item.iconSize ?? iconSize;
  const redDot = resolveRedDot(item.redDot);
  const activeColor = extractTintColor(item.activeIconStyle ?? globalStyles.activeIconStyle);
  const inactiveColor = extractTintColor(item.inactiveIconStyle ?? globalStyles.inactiveIconStyle);
  const color = active ? activeColor : inactiveColor;

  const handlePress = useCallback(
    (event: GestureResponderEvent) => {
      if (item.disabled) {
        return;
      }

      const now = Date.now();
      const doublePressed =
        item.onDoublePress !== undefined && now - lastPressAtRef.current <= doublePressDelay;

      lastPressAtRef.current = now;
      onSelect(item, index, event);
      item.onPress?.(item, index, event);

      if (doublePressed) {
        item.onDoublePress?.(item, index, event);
        lastPressAtRef.current = 0;
      }
    },
    [doublePressDelay, index, item, onSelect],
  );

  const handleLongPress = useCallback(
    (event: GestureResponderEvent) => {
      if (!item.disabled) {
        item.onLongPress?.(item, index, event);
      }
    },
    [index, item],
  );

  const handleLayout = useCallback(
    (event: LayoutChangeEvent) => {
      item.pressableProps?.onLayout?.(event);
      onLayout?.(item.key, index, event.nativeEvent.layout);
    },
    [index, item, onLayout],
  );

  return (
    <Pressable
      accessibilityLabel={item.accessibilityLabel ?? item.label}
      accessibilityRole="tab"
      accessibilityState={{ disabled: item.disabled, selected: active }}
      disabled={item.disabled}
      testID={item.testID}
      {...item.pressableProps}
      onLayout={handleLayout}
      onLongPress={handleLongPress}
      onPress={handlePress}
      style={({ pressed }) => [
        styles.pressable,
        globalStyles.itemStyle,
        item.itemStyle,
        active ? globalStyles.activeItemStyle : globalStyles.inactiveItemStyle,
        active ? item.activeItemStyle : item.inactiveItemStyle,
        item.disabled && styles.disabled,
        pressed && !item.disabled && styles.pressed,
      ]}
    >
      <View style={styles.content}>
        {resolvedIcon ? (
          <Animated.View
            style={[
              animationTarget === 'icon' || animationTarget === 'both'
                ? animatedStyle
                : undefined,
            ]}
          >
            <TabIcon
              icon={resolvedIcon}
              imageStyle={[
                active ? DEFAULT_ACTIVE_ICON_STYLE : DEFAULT_INACTIVE_ICON_STYLE,
                active ? globalStyles.activeIconStyle : globalStyles.inactiveIconStyle,
                item.iconStyle,
                active ? item.activeIconStyle : item.inactiveIconStyle,
              ]}
              state={{
                active,
                color,
                disabled: item.disabled,
                index,
                item,
                size: resolvedIconSize,
              }}
            />
          </Animated.View>
        ) : null}

        {item.label ? (
          <Animated.View
            style={[
              resolvedIcon ? { marginTop: iconTextGap } : undefined,
              animationTarget === 'text' || animationTarget === 'both'
                ? animatedStyle
                : undefined,
            ]}
          >
            <Text
              numberOfLines={1}
              style={[
                styles.label,
                active ? DEFAULT_ACTIVE_TEXT_STYLE : DEFAULT_INACTIVE_TEXT_STYLE,
                active ? globalStyles.activeTextStyle : globalStyles.inactiveTextStyle,
                item.textStyle,
                active ? item.activeTextStyle : item.inactiveTextStyle,
              ]}
            >
              {item.label}
            </Text>
          </Animated.View>
        ) : null}

        {redDot ? (
          <View
            style={[
              styles.redDot,
              {
                backgroundColor: redDot.color,
                borderRadius: redDot.size / 2,
                height: redDot.size,
                pointerEvents: 'none',
                width: redDot.size,
              },
            ]}
          />
        ) : null}
      </View>
    </Pressable>
  );
}

/**
 * active/inactive 전용 icon이 일부만 제공되어도 가능한 icon을 찾아 렌더링합니다.
 */
function resolveIcon(item: BottomTabItem, active: boolean): BottomTabIconSource | undefined {
  if (active) {
    return item.activeIcon ?? item.icon ?? item.inactiveIcon;
  }

  return item.inactiveIcon ?? item.icon ?? item.activeIcon;
}

/**
 * red dot shorthand를 실제 렌더링 값으로 정규화합니다.
 */
function resolveRedDot(redDot: BottomTabItem['redDot']) {
  if (!redDot) {
    return undefined;
  }

  if (redDot === true) {
    return {
      color: '#FF3B30',
      size: 8,
    };
  }

  return {
    color: redDot.color ?? '#FF3B30',
    size: redDot.size ?? 8,
  };
}

/**
 * SVG/custom icon에 같은 색상을 전달하기 위해 image style의 `tintColor`만 문자열로 추출합니다.
 */
function extractTintColor(style: unknown): string | undefined {
  const flattened = StyleSheet.flatten(style as StyleProp<ImageStyle>);

  if (flattened?.tintColor === undefined) {
    return undefined;
  }

  return String(flattened.tintColor);
}

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    minWidth: 44,
  },
  disabled: {
    opacity: 0.45,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    includeFontPadding: false,
    maxWidth: 96,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.86,
  },
  pressable: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    minHeight: 56,
    paddingHorizontal: 4,
  },
  redDot: {
    position: 'absolute',
    right: -2,
    top: -1,
  },
});
