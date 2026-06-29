import React from 'react';
import { Image, StyleSheet } from 'react-native';
import type { BottomTabIconSource, BottomTabRenderState } from './types';

type TabIconProps = {
  icon: BottomTabIconSource;
  imageStyle?: React.ComponentProps<typeof Image>['style'];
  state: BottomTabRenderState;
};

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
  const tintColor = flattenedImageStyle?.tintColor;

  if (flattenedImageStyle) {
    delete flattenedImageStyle.tintColor;
  }

  return (
    <Image
      resizeMode="contain"
      source={icon.source}
      style={[styles.image, { height: state.size, width: state.size }, flattenedImageStyle]}
      tintColor={tintColor}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    flexShrink: 0,
  },
});
