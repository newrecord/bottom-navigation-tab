import { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, Platform } from 'react-native';
import type {
  BottomTabAnimationConfig,
  BottomTabAnimationPreset,
} from '../types';

type AnimatedValues = {
  opacity: Animated.Value;
  scale: Animated.Value;
  translateY: Animated.Value;
};

type ResolvedAnimation = {
  duration: number;
  opacity: number;
  scale: number;
  translateY: number;
};

const DEFAULT_ANIMATION: ResolvedAnimation = {
  duration: 160,
  opacity: 1,
  scale: 1,
  translateY: 0,
};
const USE_NATIVE_DRIVER = Platform.OS !== 'web';

/**
 * active 상태 변화에 맞춰 tab item의 opacity/scale/translateY animated style을 반환합니다.
 *
 * @param active 현재 item의 active 여부입니다.
 * @param config tab selection animation 설정입니다. `'none'`이면 값을 즉시 기본 상태로 되돌립니다.
 * @returns icon/text wrapper에 바로 전달할 수 있는 animated style입니다.
 */
export function useTabAnimation(
  active: boolean,
  config: BottomTabAnimationConfig | undefined,
) {
  const values = useRef<AnimatedValues>({
    opacity: new Animated.Value(1),
    scale: new Animated.Value(1),
    translateY: new Animated.Value(0),
  }).current;

  const activePreset = typeof config === 'object' ? config.active : undefined;
  const inactivePreset = typeof config === 'object' ? config.inactive : undefined;

  useEffect(() => {
    if (!config || config === 'none') {
      values.opacity.setValue(1);
      values.scale.setValue(1);
      values.translateY.setValue(0);
      return;
    }

    const next = resolvePreset(active ? activePreset ?? 'scale' : inactivePreset, active);

    if (activePreset === 'bounce' && active) {
      Animated.sequence([
        Animated.timing(values.scale, {
          toValue: 1.16,
          duration: Math.round(next.duration * 0.55),
          easing: Easing.out(Easing.quad),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(values.scale, {
          toValue: next.scale,
          duration: Math.round(next.duration * 0.45),
          easing: Easing.out(Easing.quad),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ]).start();

      Animated.parallel([
        Animated.timing(values.opacity, {
          toValue: next.opacity,
          duration: next.duration,
          easing: Easing.out(Easing.quad),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(values.translateY, {
          toValue: next.translateY,
          duration: next.duration,
          easing: Easing.out(Easing.quad),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ]).start();
      return;
    }

    Animated.parallel([
      Animated.timing(values.opacity, {
        toValue: next.opacity,
        duration: next.duration,
        easing: Easing.out(Easing.quad),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.timing(values.scale, {
        toValue: next.scale,
        duration: next.duration,
        easing: Easing.out(Easing.quad),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.timing(values.translateY, {
        toValue: next.translateY,
        duration: next.duration,
        easing: Easing.out(Easing.quad),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    ]).start();
  }, [active, activePreset, config, inactivePreset, values]);

  return useMemo(
    () => ({
      opacity: values.opacity,
      transform: [{ scale: values.scale }, { translateY: values.translateY }],
    }),
    [values.opacity, values.scale, values.translateY],
  );
}

/**
 * animation preset 또는 custom object를 실제 Animated target 값으로 변환합니다.
 *
 * @remarks
 * inactive preset을 생략하면 opacity/scale/translateY가 기본 상태로 돌아갑니다. active preset을
 * 생략한 상태에서 animation config가 있으면 active 전환은 `scale` preset을 기본으로 사용합니다.
 */
function resolvePreset(
  preset: BottomTabAnimationPreset | undefined,
  active: boolean,
): ResolvedAnimation {
  if (!preset) {
    return DEFAULT_ANIMATION;
  }

  if (typeof preset === 'object') {
    return {
      duration: preset.duration ?? DEFAULT_ANIMATION.duration,
      opacity: preset.opacity ?? DEFAULT_ANIMATION.opacity,
      scale: preset.scale ?? DEFAULT_ANIMATION.scale,
      translateY: preset.translateY ?? DEFAULT_ANIMATION.translateY,
    };
  }

  switch (preset) {
    case 'fade':
      return {
        duration: 160,
        opacity: active ? 1 : 0.72,
        scale: 1,
        translateY: 0,
      };
    case 'scale':
      return {
        duration: 170,
        opacity: 1,
        scale: active ? 1.08 : 1,
        translateY: 0,
      };
    case 'slideUp':
      return {
        duration: 180,
        opacity: 1,
        scale: 1,
        translateY: active ? -3 : 0,
      };
    case 'bounce':
      return {
        duration: 220,
        opacity: 1,
        scale: active ? 1.06 : 1,
        translateY: 0,
      };
  }
}
