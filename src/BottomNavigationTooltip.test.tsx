import React from 'react';
import { fireEvent, render, act } from '@testing-library/react-native';
import { Text } from 'react-native';
import { BottomNavigationTooltip } from './BottomNavigationTooltip';
import type { BottomTabItem, BottomTabTooltipState } from './types';

const items: BottomTabItem[] = [
  { key: 'home', label: 'Home' },
  { key: 'promo', label: 'Promo' },
];

const itemLayouts = {
  home: { height: 56, width: 80, x: 0, y: 0 },
  promo: { height: 56, width: 80, x: 80, y: 0 },
};

const tooltip: BottomTabTooltipState = {
  anchorKey: 'promo',
  text: '{{5만원}}할인',
  testID: 'promo-tooltip',
};

describe('BottomNavigationTooltip', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('tooltip이 null이면 렌더링하지 않는다', async () => {
    const { queryByTestId } = await render(
      <BottomNavigationTooltip
        containerWidth={240}
        itemLayouts={itemLayouts}
        items={items}
        tooltip={null}
      />,
    );

    expect(queryByTestId('promo-tooltip')).toBeNull();
  });

  it('anchorKey가 있는 item 위에 tooltip을 하나만 렌더링한다', async () => {
    const { getAllByTestId } = await render(
      <BottomNavigationTooltip
        containerWidth={240}
        itemLayouts={itemLayouts}
        items={items}
        tooltip={tooltip}
      />,
    );

    expect(getAllByTestId('promo-tooltip')).toHaveLength(1);
  });

  it('tooltip press payload를 전달한다', async () => {
    const onPress = jest.fn();
    const { getByTestId } = await render(
      <BottomNavigationTooltip
        containerWidth={240}
        itemLayouts={itemLayouts}
        items={items}
        onPress={onPress}
        tooltip={tooltip}
      />,
    );

    await act(async () => {
      fireEvent(getByTestId('promo-tooltip'), 'layout', {
        nativeEvent: { layout: { height: 36, width: 120 } },
      });
    });
    fireEvent.press(getByTestId('promo-tooltip-pressable'));

    expect(onPress).toHaveBeenCalledWith(
      expect.objectContaining({
        anchorIndex: 1,
        anchorItem: items[1],
        tooltip,
      }),
    );
  });

  it('닫기 icon 클릭 시 closeButton reason으로 닫기 요청을 보낸다', async () => {
    const onCloseRequest = jest.fn();
    const { getByTestId } = await render(
      <BottomNavigationTooltip
        containerWidth={240}
        itemLayouts={itemLayouts}
        items={items}
        onCloseRequest={onCloseRequest}
        tooltip={{ ...tooltip, closeButton: true }}
      />,
    );

    await act(async () => {
      fireEvent(getByTestId('promo-tooltip'), 'layout', {
        nativeEvent: { layout: { height: 36, width: 120 } },
      });
    });
    fireEvent.press(getByTestId('promo-tooltip-close'));

    expect(onCloseRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        anchorIndex: 1,
        anchorItem: items[1],
        reason: 'closeButton',
      }),
    );
  });

  it('closeButton icon을 custom icon으로 교체할 수 있다', async () => {
    const renderIcon = jest.fn(({ color, size }) => (
      <Text testID="custom-close-icon">
        {color}:{size}
      </Text>
    ));
    const { getByTestId } = await render(
      <BottomNavigationTooltip
        containerWidth={240}
        itemLayouts={itemLayouts}
        items={items}
        tooltip={{
          ...tooltip,
          closeButton: {
            color: '#CCFBF1',
            icon: {
              type: 'custom',
              render: renderIcon,
            },
            size: 18,
          },
        }}
      />,
    );

    await act(async () => {
      fireEvent(getByTestId('promo-tooltip'), 'layout', {
        nativeEvent: { layout: { height: 36, width: 120 } },
      });
    });

    expect(getByTestId('custom-close-icon')).toBeTruthy();
    expect(renderIcon).toHaveBeenCalledWith(
      expect.objectContaining({
        anchorIndex: 1,
        anchorItem: items[1],
        color: '#CCFBF1',
        size: 18,
        tooltip: expect.objectContaining({
          anchorKey: 'promo',
        }),
      }),
    );
  });

  it('autoCloseMs 만료 시 autoClose reason으로 닫기 요청을 보낸다', async () => {
    jest.useFakeTimers();
    const onCloseRequest = jest.fn();

    await render(
      <BottomNavigationTooltip
        containerWidth={240}
        itemLayouts={itemLayouts}
        items={items}
        onCloseRequest={onCloseRequest}
        tooltip={{ ...tooltip, autoCloseMs: 1000 }}
      />,
    );

    await act(async () => {
      jest.advanceTimersByTime(1000);
    });

    expect(onCloseRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        reason: 'autoClose',
      }),
    );
  });
});
