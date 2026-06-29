import type { ImageStyle, TextStyle, ViewStyle } from 'react-native';
import type { CornerRadius, EdgeInsets } from '../types';

/** inactive image icon에 적용되는 기본 opacity입니다. */
export const DEFAULT_INACTIVE_ICON_STYLE: ImageStyle = {
  opacity: 0.7,
};

/** active image icon에 적용되는 기본 opacity입니다. */
export const DEFAULT_ACTIVE_ICON_STYLE: ImageStyle = {
  opacity: 1,
};

/** inactive label에 적용되는 기본 opacity입니다. */
export const DEFAULT_INACTIVE_TEXT_STYLE: TextStyle = {
  opacity: 0.7,
};

/** active label에 적용되는 기본 opacity입니다. */
export const DEFAULT_ACTIVE_TEXT_STYLE: TextStyle = {
  opacity: 1,
};

/**
 * `EdgeInsets` 입력을 React Native padding/margin style object로 변환합니다.
 *
 * @param prop 변환할 style prefix입니다.
 * @param value 숫자 또는 방향별 간격 값입니다.
 */
export function edgeInsetsToStyle(
  prop: 'padding' | 'margin',
  value?: EdgeInsets,
): ViewStyle | undefined {
  if (value === undefined) {
    return undefined;
  }

  if (typeof value === 'number') {
    return { [prop]: value } as ViewStyle;
  }

  return {
    [`${prop}Top`]: value.top ?? value.vertical,
    [`${prop}Right`]: value.right ?? value.horizontal,
    [`${prop}Bottom`]: value.bottom ?? value.vertical,
    [`${prop}Left`]: value.left ?? value.horizontal,
    [`${prop}Start`]: value.start,
    [`${prop}End`]: value.end,
  } as ViewStyle;
}

/**
 * `CornerRadius` 입력을 React Native border radius style object로 변환합니다.
 */
export function cornerRadiusToStyle(value?: CornerRadius): ViewStyle | undefined {
  if (value === undefined) {
    return undefined;
  }

  if (typeof value === 'number') {
    return { borderRadius: value };
  }

  return {
    borderTopLeftRadius: value.topLeft,
    borderTopRightRadius: value.topRight,
    borderBottomLeftRadius: value.bottomLeft,
    borderBottomRightRadius: value.bottomRight,
    borderTopStartRadius: value.topStart,
    borderTopEndRadius: value.topEnd,
    borderBottomStartRadius: value.bottomStart,
    borderBottomEndRadius: value.bottomEnd,
  };
}
