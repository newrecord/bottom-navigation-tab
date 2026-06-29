import React, { useCallback, useMemo, useState } from 'react';
import {
  StyleSheet,
  View,
  type GestureResponderEvent,
  type LayoutChangeEvent,
  type LayoutRectangle,
} from 'react-native';
import { BottomNavigationItem } from './BottomNavigationItem';
import { BottomNavigationTooltip } from './BottomNavigationTooltip';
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

/**
 * Bottom Navigation Tab의 최상위 runtime 구현입니다.
 *
 * @remarks
 * bar container와 tooltip layer를 같은 root 안에서 분리해 tooltip overflow가 bar radius나
 * padding에 의해 잘리지 않도록 합니다. 선택 상태는 `activeKey` 존재 여부에 따라 controlled
 * 또는 uncontrolled로 동작합니다.
 *
 * @example
 * ```tsx
 * <BottomNavigationTab items={items} activeKey={activeKey} onChange={setActiveKey} />
 * ```
 */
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
  onTooltipCloseRequest,
  onTooltipPress,
  padding,
  radius,
  style,
  testID,
  tooltip = null,
}: BottomNavigationTabProps) {
  validateItems(items);
  const [containerWidth, setContainerWidth] = useState(0);
  const [itemLayouts, setItemLayouts] = useState<
    Record<string, LayoutRectangle | undefined>
  >({});

  const { controlled, currentKey, setInternalKey } = useControlledKey({
    activeKey,
    defaultActiveKey,
    items,
  });

  const rootStyle = useMemo(
    () => [styles.root, edgeInsetsToStyle('margin', margin)],
    [margin],
  );

  const containerStyle = useMemo(
    () => [
      styles.container,
      { backgroundColor },
      edgeInsetsToStyle('padding', padding),
      cornerRadiusToStyle(radius),
      style,
    ],
    [backgroundColor, padding, radius, style],
  );

  const handleContainerLayout = useCallback((event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width);
  }, []);

  /**
   * Tooltip이 anchor tab의 실제 중앙을 계산할 수 있도록 item별 layout을 저장합니다.
   * 같은 layout이면 state를 유지해 불필요한 rerender를 줄입니다.
   */
  const handleItemLayout = useCallback(
    (key: string, _index: number, layout: LayoutRectangle) => {
      setItemLayouts((prev) => {
        const previous = prev[key];

        if (
          previous &&
          previous.x === layout.x &&
          previous.y === layout.y &&
          previous.width === layout.width &&
          previous.height === layout.height
        ) {
          return prev;
        }

        return {
          ...prev,
          [key]: layout,
        };
      });
    },
    [],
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
    <View style={rootStyle}>
      <BottomNavigationTooltip
        containerWidth={containerWidth}
        itemLayouts={itemLayouts}
        items={items}
        onCloseRequest={onTooltipCloseRequest}
        onPress={onTooltipPress}
        tooltip={tooltip}
      />

      <View
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="tablist"
        onLayout={handleContainerLayout}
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
            onLayout={handleItemLayout}
            onSelect={handleSelect}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    overflow: 'visible',
  },
  root: {
    overflow: 'visible',
    position: 'relative',
  },
});
