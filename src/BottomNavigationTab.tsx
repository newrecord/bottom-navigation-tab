import React, { useCallback, useMemo } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';
import { BottomNavigationItem } from './BottomNavigationItem';
import { useControlledKey } from './hooks/useControlledKey';
import type { BottomNavigationTabProps, BottomTabItem } from './types';
import {
  cornerRadiusToStyle,
  edgeInsetsToStyle,
} from './utils/style';
import { validateItems } from './utils/validation';

const DEFAULT_ICON_TEXT_GAP = 4;
const DEFAULT_ICON_SIZE = 24;
const DEFAULT_DOUBLE_PRESS_DELAY = 300;

export function BottomNavigationTab({
  accessibilityLabel,
  activeIconStyle,
  activeItemStyle,
  activeKey,
  activeTextStyle,
  animation = 'none',
  backgroundColor = '#FFFFFF',
  defaultActiveKey,
  doublePressDelay = DEFAULT_DOUBLE_PRESS_DELAY,
  iconSize = DEFAULT_ICON_SIZE,
  iconTextGap = DEFAULT_ICON_TEXT_GAP,
  inactiveIconStyle,
  inactiveItemStyle,
  inactiveTextStyle,
  itemStyle,
  items,
  margin,
  onChange,
  padding,
  radius,
  style,
  testID,
}: BottomNavigationTabProps) {
  validateItems(items);

  const { controlled, currentKey, setInternalKey } = useControlledKey({
    activeKey,
    defaultActiveKey,
    items,
  });

  const containerStyle = useMemo(
    () => [
      styles.container,
      { backgroundColor },
      edgeInsetsToStyle('padding', padding),
      edgeInsetsToStyle('margin', margin),
      cornerRadiusToStyle(radius),
      style,
    ],
    [backgroundColor, margin, padding, radius, style],
  );

  const handleSelect = useCallback(
    (item: BottomTabItem, index: number, _event: GestureResponderEvent) => {
      if (item.key === currentKey) {
        return;
      }

      if (!controlled) {
        setInternalKey(item.key);
      }

      onChange?.(item.key, item, index);
    },
    [controlled, currentKey, onChange, setInternalKey],
  );

  return (
    <View
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="tablist"
      style={containerStyle}
      testID={testID}
    >
      {items.map((item, index) => (
        <BottomNavigationItem
          active={item.key === currentKey}
          animation={animation}
          doublePressDelay={doublePressDelay}
          globalStyles={{
            activeIconStyle,
            activeItemStyle,
            activeTextStyle,
            inactiveIconStyle,
            inactiveItemStyle,
            inactiveTextStyle,
            itemStyle,
          }}
          iconSize={iconSize}
          iconTextGap={iconTextGap}
          index={index}
          item={item}
          key={item.key}
          onSelect={handleSelect}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
});
