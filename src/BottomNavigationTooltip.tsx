import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  I18nManager,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
  type LayoutRectangle,
} from 'react-native';
import type {
  BottomTabItem,
  BottomTabTooltipAnimationConfig,
  BottomTabTooltipAnimationPreset,
  BottomTabTooltipCloseIconSource,
  BottomTabTooltipClosePayload,
  BottomTabTooltipCloseReason,
  BottomTabTooltipPressPayload,
  BottomTabTooltipState,
  EdgeInsets,
} from './types';
import {
  getSafeTooltipHorizontalMargin,
  getTooltipPlacement,
} from './utils/tooltipLayout';
import { parseTooltipText } from './utils/tooltipText';
import { cornerRadiusToStyle } from './utils/style';

type BottomNavigationTooltipProps = {
  /** bottom navigation container width입니다. body clamp 계산에 사용합니다. */
  containerWidth: number;
  /** tab item별 layout입니다. `tooltip.anchorKey`의 anchor center 계산에 사용합니다. */
  itemLayouts: Record<string, LayoutRectangle | undefined>;
  /** anchor item 검색과 callback payload 생성을 위한 item 목록입니다. */
  items: readonly BottomTabItem[];
  /** close button 또는 auto close 조건에서 호출할 close request callback입니다. */
  onCloseRequest?: (payload: BottomTabTooltipClosePayload) => void;
  /** tooltip body press callback입니다. */
  onPress?: (payload: BottomTabTooltipPressPayload) => void;
  /** controlled tooltip state입니다. `null`이면 tooltip을 숨깁니다. */
  tooltip?: BottomTabTooltipState | null;
};

type TooltipMotion = {
  /** animation duration입니다. */
  duration: number;
  /** 목표 opacity입니다. */
  opacity: number;
  /** 목표 scale입니다. */
  scale: number;
  /** 목표 translateY입니다. */
  translateY: number;
};

type TooltipLayout = {
  height: number;
  width: number;
};

type Anchor = {
  index: number;
  item: BottomTabItem;
};

type ResolvedCloseButton = {
  accessibilityLabel: string;
  color: string;
  icon?: BottomTabTooltipCloseIconSource;
  iconStyle?: NonNullable<
    Exclude<BottomTabTooltipState['closeButton'], boolean>
  >['iconStyle'];
  size: number;
};

const DEFAULT_BACKGROUND_COLOR = '#111827';
const DEFAULT_EDGE_HEIGHT = 8;
const DEFAULT_EDGE_WIDTH = 14;
const DEFAULT_EDGE_OVERLAP = 1;
const DEFAULT_GAP = 0;
const DEFAULT_MINIMUM_TOOLTIP_WIDTH = 96;
const DEFAULT_RADIUS = 12;
const DEFAULT_TEXT_STYLE = {
  color: '#FFFFFF',
  fontSize: 13,
  fontWeight: '700' as const,
};
const DEFAULT_HIGHLIGHT_TEXT_STYLE = {
  color: '#FDE047',
  fontWeight: '900' as const,
};
const DEFAULT_TOOLTIP_MARGIN = 4;
const USE_NATIVE_DRIVER = Platform.OS !== 'web';
const VISIBLE_MOTION: TooltipMotion = {
  duration: 160,
  opacity: 1,
  scale: 1,
  translateY: 0,
};

/**
 * Bottom navigation tab 위에 표시되는 controlled tooltip layer입니다.
 *
 * @remarks
 * Tooltip은 parent가 `tooltip` prop으로 노출 여부를 제어합니다. 내부에서는 exit animation을
 * 처리하기 위해 `renderedTooltip`을 잠시 보관하지만, close button/auto close는 항상
 * `onCloseRequest`만 호출하고 실제 닫힘은 parent state 변경에 맡깁니다.
 */
export function BottomNavigationTooltip({
  containerWidth,
  itemLayouts,
  items,
  onCloseRequest,
  onPress,
  tooltip,
}: BottomNavigationTooltipProps) {
  const [renderedTooltip, setRenderedTooltip] = useState<BottomTabTooltipState | null>(
    tooltip ?? null,
  );
  const [tooltipLayout, setTooltipLayout] = useState<TooltipLayout>({
    height: 0,
    width: 0,
  });
  const animatedValues = useRef({
    opacity: new Animated.Value(1),
    scale: new Animated.Value(1),
    translateY: new Animated.Value(0),
  }).current;
  const currentTooltipRef = useRef<BottomTabTooltipState | null>(tooltip ?? null);
  const renderedTooltipRef = useRef<BottomTabTooltipState | null>(renderedTooltip);
  const itemsRef = useRef(items);
  const onCloseRequestRef = useRef(onCloseRequest);
  const exitingRef = useRef(false);
  const tooltipLifecycleKey = getTooltipLifecycleKey(tooltip);

  currentTooltipRef.current = tooltip ?? null;
  itemsRef.current = items;
  onCloseRequestRef.current = onCloseRequest;

  /**
   * timer callback과 exit animation callback이 최신 controlled value를 읽을 수 있도록 ref를
   * 유지합니다. dependency array에 tooltip object 전체를 넣으면 inline object rerender마다
   * auto close timer가 재시작되므로 lifecycle key와 ref를 분리합니다.
   */
  useEffect(() => {
    currentTooltipRef.current = tooltip ?? null;
  }, [tooltip]);

  useEffect(() => {
    renderedTooltipRef.current = renderedTooltip;
  }, [renderedTooltip]);

  /**
   * tooltip lifecycle을 관리합니다.
   *
   * 같은 lifecycle key에서는 content/style 업데이트만 반영하고 layout reset과 enter animation은
   * 재시작하지 않습니다. `tooltip=null`이 되면 exit animation이 끝난 뒤 DOM에서 제거합니다.
   */
  useEffect(() => {
    if (tooltip) {
      const previousLifecycleKey = getTooltipLifecycleKey(renderedTooltipRef.current);
      const lifecycleChanged = tooltipLifecycleKey !== previousLifecycleKey;

      if (lifecycleChanged || exitingRef.current) {
        exitingRef.current = false;
        setTooltipLayout({ height: 0, width: 0 });
        runEnterAnimation(animatedValues, tooltip.animation);
      }

      setRenderedTooltip(tooltip);
      return;
    }

    const exitingTooltip = renderedTooltipRef.current;
    if (!exitingTooltip || exitingRef.current) {
      return;
    }

    exitingRef.current = true;
    runExitAnimation(animatedValues, exitingTooltip.animation, () => {
      if (!currentTooltipRef.current) {
        setRenderedTooltip(null);
      }

      exitingRef.current = false;
    });
  }, [animatedValues, tooltip, tooltipLifecycleKey]);

  /**
   * auto close timer는 lifecycle key 기준으로 한 번만 시작합니다.
   *
   * @remarks
   * parent가 매 render마다 새 tooltip object를 만들어도 `id`, `anchorKey`, `text`가 같으면
   * 같은 timer가 유지됩니다. timer가 만료되는 시점에는 ref에서 최신 tooltip과 callback을 읽어
   * style/content 업데이트가 payload에 반영되도록 합니다.
   */
  useEffect(() => {
    if (!tooltip?.autoCloseMs || tooltip.autoCloseMs <= 0) {
      return undefined;
    }

    const lifecycleKey = tooltipLifecycleKey;
    const anchor = findAnchor(itemsRef.current, tooltip.anchorKey);
    if (!anchor) {
      return undefined;
    }

    const timer = setTimeout(() => {
      const latestTooltip = currentTooltipRef.current;

      if (!latestTooltip || getTooltipLifecycleKey(latestTooltip) !== lifecycleKey) {
        return;
      }

      const latestAnchor = findAnchor(itemsRef.current, latestTooltip.anchorKey);
      if (!latestAnchor) {
        return;
      }

      onCloseRequestRef.current?.({
        anchorIndex: latestAnchor.index,
        anchorItem: latestAnchor.item,
        reason: 'autoClose',
        tooltip: latestTooltip,
      });
    }, tooltip.autoCloseMs);

    return () => {
      clearTimeout(timer);
    };
  }, [tooltipLifecycleKey]);

  const anchor = renderedTooltip
    ? findAnchor(items, renderedTooltip.anchorKey)
    : undefined;
  const anchorLayout = renderedTooltip
    ? itemLayouts[renderedTooltip.anchorKey]
    : undefined;

  useEffect(() => {
    if (!renderedTooltip || anchor) {
      return;
    }

    if ((globalThis as { __DEV__?: boolean }).__DEV__) {
      console.warn(
        `BottomNavigationTab tooltip anchorKey was not found: ${renderedTooltip.anchorKey}`,
      );
    }
  }, [anchor, renderedTooltip]);

  const segments = useMemo(
    () => parseTooltipText(renderedTooltip?.text ?? ''),
    [renderedTooltip?.text],
  );

  const handleTooltipPress = useCallback(
    (event: GestureResponderEvent) => {
      if (!renderedTooltip || !anchor) {
        return;
      }

      onPress?.({
        anchorIndex: anchor.index,
        anchorItem: anchor.item,
        event,
        tooltip: renderedTooltip,
      });
    },
    [anchor, onPress, renderedTooltip],
  );

  const requestClose = useCallback(
    (reason: BottomTabTooltipCloseReason) => {
      if (!renderedTooltip || !anchor) {
        return;
      }

      onCloseRequest?.({
        anchorIndex: anchor.index,
        anchorItem: anchor.item,
        reason,
        tooltip: renderedTooltip,
      });
    },
    [anchor, onCloseRequest, renderedTooltip],
  );

  if (!renderedTooltip || !anchor || !anchorLayout) {
    return null;
  }

  const backgroundColor = renderedTooltip.backgroundColor ?? DEFAULT_BACKGROUND_COLOR;
  const edgeWidth = renderedTooltip.edge?.width ?? DEFAULT_EDGE_WIDTH;
  const edgeHeight = renderedTooltip.edge?.height ?? DEFAULT_EDGE_HEIGHT;
  const edgeOffsetX = renderedTooltip.edge?.offsetX ?? 0;
  const gap = renderedTooltip.gap ?? DEFAULT_GAP;
  const edgeOverlap = gap === 0 ? DEFAULT_EDGE_OVERLAP : 0;
  const requestedTooltipMargin = resolveTooltipHorizontalMargin(renderedTooltip.margin);
  const tooltipMargin = getSafeTooltipHorizontalMargin({
    containerWidth,
    left: requestedTooltipMargin.left,
    minimumTooltipWidth: Math.max(DEFAULT_MINIMUM_TOOLTIP_WIDTH, edgeWidth),
    right: requestedTooltipMargin.right,
  });
  const measured = tooltipLayout.width > 0 && tooltipLayout.height > 0;
  const placement = getTooltipPlacement({
    anchorWidth: anchorLayout.width,
    anchorX: anchorLayout.x,
    containerWidth,
    edgeOffsetX,
    edgeWidth,
    screenInsetLeft: tooltipMargin.left,
    screenInsetRight: tooltipMargin.right,
    tooltipWidth: tooltipLayout.width,
  });
  const closeButton = resolveCloseButton(renderedTooltip.closeButton);
  const pointerEvents = measured ? 'box-none' : 'none';

  return (
    <Animated.View
      pointerEvents={Platform.OS === 'web' ? undefined : pointerEvents}
      style={[
        styles.layer,
        {
          left: placement.left,
          opacity: measured ? animatedValues.opacity : 0,
          pointerEvents: Platform.OS === 'web' ? (measured ? 'auto' : 'none') : undefined,
          top: measured ? -(tooltipLayout.height + edgeHeight + gap - edgeOverlap) : 0,
          transform: [
            { scale: animatedValues.scale },
            { translateY: animatedValues.translateY },
          ],
        },
      ]}
    >
      <View
        onLayout={(event) => {
          const { height, width } = event.nativeEvent.layout;
          setTooltipLayout((prev) => {
            if (prev.height === height && prev.width === width) {
              return prev;
            }

            return { height, width };
          });
        }}
        style={[
          styles.body,
          {
            backgroundColor,
          },
          cornerRadiusToStyle(renderedTooltip.radius ?? DEFAULT_RADIUS),
          renderedTooltip.contentStyle,
          {
            // contentStyle이 큰 width/maxWidth를 지정해도 최종 안전 너비가 우선해야 합니다.
            maxWidth: tooltipMargin.maxWidth,
          },
        ]}
        testID={renderedTooltip.testID}
      >
        <Pressable
          accessibilityLabel={renderedTooltip.text}
          accessibilityRole="button"
          onPress={handleTooltipPress}
          style={styles.pressTarget}
          testID={renderedTooltip.testID ? `${renderedTooltip.testID}-pressable` : undefined}
        />

        <Text
          style={[
            styles.text,
            DEFAULT_TEXT_STYLE,
            renderedTooltip.textStyle,
          ]}
        >
          {segments.map((segment, index) => (
            <Text
              key={`${segment.highlighted ? 'highlight' : 'text'}-${index}`}
              style={
                segment.highlighted
                  ? [DEFAULT_HIGHLIGHT_TEXT_STYLE, renderedTooltip.highlightTextStyle]
                  : undefined
              }
            >
              {segment.text}
            </Text>
          ))}
        </Text>

        {closeButton ? (
          <Pressable
            accessibilityLabel={closeButton.accessibilityLabel}
            accessibilityRole="button"
            hitSlop={6}
            onPress={(event) => {
              event.stopPropagation?.();
              requestClose('closeButton');
            }}
            style={[
              styles.closeButton,
              {
                height: closeButton.size,
                width: closeButton.size,
              },
            ]}
            testID={renderedTooltip.testID ? `${renderedTooltip.testID}-close` : undefined}
          >
            <TooltipCloseIcon
              anchor={anchor}
              closeButton={closeButton}
              tooltip={renderedTooltip}
            />
          </Pressable>
        ) : null}
      </View>

      <View
        style={[
          styles.edge,
          {
            borderLeftWidth: edgeWidth / 2,
            borderRightWidth: edgeWidth / 2,
            borderTopColor: renderedTooltip.edge?.color ?? backgroundColor,
            borderTopWidth: edgeHeight,
            marginLeft: placement.edgeLeft,
            pointerEvents: 'none',
          },
        ]}
      />
    </Animated.View>
  );
}

/**
 * tooltip margin 입력에서 좌우 값만 추출합니다.
 *
 * @remarks
 * RTL 환경에서는 `start`/`end`를 물리적인 left/right로 바꿔 계산합니다. tooltip의 세로 위치는
 * `gap`이 담당하므로 `top`/`bottom`/`vertical`은 이 계산에서 사용하지 않습니다.
 */
function resolveTooltipHorizontalMargin(value?: EdgeInsets) {
  if (value === undefined) {
    return {
      left: DEFAULT_TOOLTIP_MARGIN,
      right: DEFAULT_TOOLTIP_MARGIN,
    };
  }

  if (typeof value === 'number') {
    const margin = normalizeMarginValue(value);

    return {
      left: margin,
      right: margin,
    };
  }

  const start = I18nManager.isRTL ? value.end : value.start;
  const end = I18nManager.isRTL ? value.start : value.end;

  return {
    left: normalizeMarginValue(value.left ?? start ?? value.horizontal ?? 0),
    right: normalizeMarginValue(value.right ?? end ?? value.horizontal ?? 0),
  };
}

/** 음수 margin이 layout 계산을 뒤집지 않도록 0 이상으로 정규화합니다. */
function normalizeMarginValue(value: number) {
  return Math.max(0, value);
}

/**
 * tooltip의 enter/layout/auto close lifecycle을 구분하는 key를 만듭니다.
 *
 * @remarks
 * object identity가 아니라 `id`, `anchorKey`, `text`를 기준으로 삼아 inline object rerender에
 * animation과 timer가 흔들리지 않게 합니다.
 */
function getTooltipLifecycleKey(tooltip: BottomTabTooltipState | null | undefined) {
  if (!tooltip) {
    return null;
  }

  return [
    tooltip.anchorKey,
    tooltip.text,
    tooltip.id === undefined ? 'no-id' : `${typeof tooltip.id}:${String(tooltip.id)}`,
  ].join('\u0000');
}

/** anchorKey에 해당하는 item과 index를 찾습니다. */
function findAnchor(items: readonly BottomTabItem[], anchorKey: string): Anchor | undefined {
  const index = items.findIndex((item) => item.key === anchorKey);
  const item = items[index];

  if (index < 0 || !item) {
    return undefined;
  }

  return { index, item };
}

/** `closeButton` shorthand를 실제 렌더링에 필요한 값으로 정규화합니다. */
function resolveCloseButton(
  closeButton: BottomTabTooltipState['closeButton'],
): ResolvedCloseButton | undefined {
  if (!closeButton) {
    return undefined;
  }

  if (closeButton === true) {
    return {
      accessibilityLabel: 'Close tooltip',
      color: '#FFFFFF',
      size: 14,
    };
  }

  return {
    accessibilityLabel: closeButton.accessibilityLabel ?? 'Close tooltip',
    color: closeButton.color ?? '#FFFFFF',
    icon: closeButton.icon,
    iconStyle: closeButton.iconStyle,
    size: closeButton.size ?? 14,
  };
}

/**
 * tooltip close icon을 기본 X, image, SVG, custom renderer 중 하나로 렌더링합니다.
 */
function TooltipCloseIcon({
  anchor,
  closeButton,
  tooltip,
}: {
  anchor: Anchor;
  closeButton: ResolvedCloseButton;
  tooltip: BottomTabTooltipState;
}) {
  const { color, icon, iconStyle, size } = closeButton;

  if (!icon) {
    return <DefaultCloseIcon color={color} size={size} />;
  }

  if (icon.type === 'custom') {
    return (
      <>
        {icon.render({
          anchorIndex: anchor.index,
          anchorItem: anchor.item,
          color,
          size,
          tooltip,
        })}
      </>
    );
  }

  if (icon.type === 'svg') {
    const SvgIcon = icon.component;

    return (
      <SvgIcon
        color={color}
        fill="none"
        height={size}
        stroke={color}
        width={size}
      />
    );
  }

  const flattenedIconStyle = StyleSheet.flatten(iconStyle);
  const { tintColor, ...iconStyleWithoutTint } = flattenedIconStyle ?? {};

  return (
    <Image
      resizeMode="contain"
      source={icon.source}
      style={[
        styles.closeImageIcon,
        { height: size, width: size },
        iconStyleWithoutTint,
      ]}
      tintColor={tintColor ?? color}
    />
  );
}

/** 별도 icon이 없을 때 사용하는 기본 X icon입니다. */
function DefaultCloseIcon({ color, size }: { color: string; size: number }) {
  const thickness = Math.max(2, size * 0.14);
  const lineWidth = size * 0.88;
  const lineLeft = (size - lineWidth) / 2;
  const lineTop = (size - thickness) / 2;

  return (
    <View
      style={[
        styles.defaultCloseIcon,
        {
          height: size,
          width: size,
        },
      ]}
    >
      <View
        style={[
          styles.defaultCloseIconLine,
          {
            backgroundColor: color,
            borderRadius: thickness / 2,
            height: thickness,
            left: lineLeft,
            top: lineTop,
            transform: [{ rotate: '45deg' }],
            width: lineWidth,
          },
        ]}
      />
      <View
        style={[
          styles.defaultCloseIconLine,
          {
            backgroundColor: color,
            borderRadius: thickness / 2,
            height: thickness,
            left: lineLeft,
            top: lineTop,
            transform: [{ rotate: '-45deg' }],
            width: lineWidth,
          },
        ]}
      />
    </View>
  );
}

/** tooltip이 새 lifecycle로 나타날 때 enter animation을 실행합니다. */
function runEnterAnimation(
  values: {
    opacity: Animated.Value;
    scale: Animated.Value;
    translateY: Animated.Value;
  },
  config: BottomTabTooltipAnimationConfig | undefined,
) {
  const hidden = resolveHiddenMotion(config, 'enter');

  if (!hidden) {
    setMotionValues(values, VISIBLE_MOTION);
    return;
  }

  setMotionValues(values, hidden);
  animateMotion(values, VISIBLE_MOTION, hidden.duration);
}

/** tooltip이 parent state에서 `null`로 바뀐 뒤 unmount 전 exit animation을 실행합니다. */
function runExitAnimation(
  values: {
    opacity: Animated.Value;
    scale: Animated.Value;
    translateY: Animated.Value;
  },
  config: BottomTabTooltipAnimationConfig | undefined,
  onComplete: () => void,
) {
  const hidden = resolveHiddenMotion(config, 'exit');

  if (!hidden) {
    onComplete();
    return;
  }

  animateMotion(values, hidden, hidden.duration, onComplete);
}

/** preset 또는 custom config를 hidden motion 값으로 변환합니다. */
function resolveHiddenMotion(
  config: BottomTabTooltipAnimationConfig | undefined,
  phase: 'enter' | 'exit',
): TooltipMotion | undefined {
  const preset = resolvePreset(config, phase);

  if (!preset) {
    return undefined;
  }

  if (typeof preset === 'object') {
    return {
      duration: preset.duration ?? 160,
      opacity: preset.opacity ?? 0,
      scale: preset.scale ?? 1,
      translateY: preset.translateY ?? 0,
    };
  }

  switch (preset) {
    case 'fade':
      return {
        duration: 160,
        opacity: 0,
        scale: 1,
        translateY: 0,
      };
    case 'scale':
      return {
        duration: 180,
        opacity: 0,
        scale: 0.96,
        translateY: 0,
      };
    case 'slideUp':
      return {
        duration: 180,
        opacity: 0,
        scale: 1,
        translateY: 6,
      };
  }
}

/** phase별 tooltip animation preset을 선택합니다. */
function resolvePreset(
  config: BottomTabTooltipAnimationConfig | undefined,
  phase: 'enter' | 'exit',
): BottomTabTooltipAnimationPreset | undefined {
  if (!config || config === 'none') {
    return undefined;
  }

  if (typeof config === 'string') {
    return config;
  }

  if (isTooltipPhaseConfig(config)) {
    return config[phase];
  }

  return config as BottomTabTooltipAnimationPreset;
}

/** object config가 enter/exit phase map인지 판별합니다. */
function isTooltipPhaseConfig(
  config: Exclude<BottomTabTooltipAnimationConfig, 'none' | string>,
): config is {
  enter?: BottomTabTooltipAnimationPreset;
  exit?: BottomTabTooltipAnimationPreset;
} {
  return 'enter' in config || 'exit' in config;
}

/** Animated.Value들을 지정 motion 값으로 즉시 설정합니다. */
function setMotionValues(
  values: {
    opacity: Animated.Value;
    scale: Animated.Value;
    translateY: Animated.Value;
  },
  motion: TooltipMotion,
) {
  values.opacity.setValue(motion.opacity);
  values.scale.setValue(motion.scale);
  values.translateY.setValue(motion.translateY);
}

/** opacity, scale, translateY를 같은 easing으로 병렬 실행합니다. */
function animateMotion(
  values: {
    opacity: Animated.Value;
    scale: Animated.Value;
    translateY: Animated.Value;
  },
  motion: TooltipMotion,
  duration: number,
  onComplete?: () => void,
) {
  Animated.parallel([
    Animated.timing(values.opacity, {
      duration,
      easing: Easing.out(Easing.quad),
      toValue: motion.opacity,
      useNativeDriver: USE_NATIVE_DRIVER,
    }),
    Animated.timing(values.scale, {
      duration,
      easing: Easing.out(Easing.quad),
      toValue: motion.scale,
      useNativeDriver: USE_NATIVE_DRIVER,
    }),
    Animated.timing(values.translateY, {
      duration,
      easing: Easing.out(Easing.quad),
      toValue: motion.translateY,
      useNativeDriver: USE_NATIVE_DRIVER,
    }),
  ]).start(({ finished }) => {
    if (finished) {
      onComplete?.();
    }
  });
}

const styles = StyleSheet.create({
  body: {
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 8,
    position: 'relative',
  },
  closeButton: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
    position: 'relative',
    zIndex: 2,
  },
  closeImageIcon: {
    flexShrink: 0,
  },
  defaultCloseIcon: {
    position: 'relative',
  },
  defaultCloseIconLine: {
    position: 'absolute',
  },
  edge: {
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    height: 0,
    width: 0,
  },
  layer: {
    alignItems: 'flex-start',
    position: 'absolute',
    zIndex: 10,
  },
  pressTarget: {
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
    zIndex: 1,
  },
  text: {
    flexShrink: 1,
    pointerEvents: 'none',
    position: 'relative',
    zIndex: 2,
  },
});
