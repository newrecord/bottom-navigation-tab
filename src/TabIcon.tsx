import React from 'react';
import { Image, StyleSheet } from 'react-native';
import type { BottomTabIconSource, BottomTabRenderState } from './types';

type TabIconProps = {
  /** 렌더링할 icon source입니다. */
  icon: BottomTabIconSource;
  /** image icon에만 적용되는 style입니다. */
  imageStyle?: React.ComponentProps<typeof Image>['style'];
  /** custom/SVG/image icon renderer에 전달할 현재 tab 상태입니다. */
  state: BottomTabRenderState;
};

/**
 * `BottomTabIconSource` 종류에 따라 image, SVG, custom icon을 렌더링합니다.
 *
 * @remarks
 * image icon은 `tintColor`를 `Image` prop으로 분리해야 하므로 flatten된 style에서
 * 구조 분해로 제거합니다. 이때 caller가 넘긴 원본 style object는 mutate하지 않습니다.
 */
export function TabIcon({ icon, imageStyle, state }: TabIconProps) {
  if (icon.type === 'custom') {
    return <>{icon.render(state)}</>;
  }

  if (icon.type === 'svg') {
    const SvgIcon = icon.component;

    return (
      <SvgIcon
        color={state.color}
        fill="none"
        height={state.size}
        stroke={state.color}
        width={state.size}
      />
    );
  }

  const flattenedImageStyle = StyleSheet.flatten(imageStyle);
  const { tintColor, ...imageStyleWithoutTint } = flattenedImageStyle ?? {};

  return (
    <Image
      resizeMode="contain"
      source={icon.source}
      style={[styles.image, { height: state.size, width: state.size }, imageStyleWithoutTint]}
      tintColor={tintColor}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    flexShrink: 0,
  },
});
