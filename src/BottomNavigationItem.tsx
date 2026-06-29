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
  active: boolean;
  animation?: BottomTabAnimationConfig;
  doublePressDelay: number;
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
  iconSize: number;
  iconTextGap: number;
  index: number;
  item: BottomTabItem;
  onLayout?: (key: string, index: number, layout: LayoutRectangle) => void;
  onSelect: (
    item: BottomTabItem,
    index: number,
    event: GestureResponderEvent,
  ) => void;
};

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

function resolveIcon(item: BottomTabItem, active: boolean): BottomTabIconSource | undefined {
  if (active) {
    return item.activeIcon ?? item.icon ?? item.inactiveIcon;
  }

  return item.inactiveIcon ?? item.icon ?? item.activeIcon;
}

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
