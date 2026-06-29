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
  containerWidth: number;
  itemLayouts: Record<string, LayoutRectangle | undefined>;
  items: readonly BottomTabItem[];
  onCloseRequest?: (payload: BottomTabTooltipClosePayload) => void;
  onPress?: (payload: BottomTabTooltipPressPayload) => void;
  tooltip?: BottomTabTooltipState | null;
};

type TooltipMotion = {
  duration: number;
  opacity: number;
  scale: number;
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
  const exitingRef = useRef(false);

  useEffect(() => {
    currentTooltipRef.current = tooltip ?? null;
  }, [tooltip]);

  useEffect(() => {
    renderedTooltipRef.current = renderedTooltip;
  }, [renderedTooltip]);

  useEffect(() => {
    if (tooltip) {
      exitingRef.current = false;
      setTooltipLayout({ height: 0, width: 0 });
      setRenderedTooltip(tooltip);
      runEnterAnimation(animatedValues, tooltip.animation);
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
  }, [animatedValues, tooltip]);

  useEffect(() => {
    if (!tooltip?.autoCloseMs || tooltip.autoCloseMs <= 0) {
      return undefined;
    }

    const anchor = findAnchor(items, tooltip.anchorKey);
    if (!anchor) {
      return undefined;
    }

    const timer = setTimeout(() => {
      onCloseRequest?.({
        anchorIndex: anchor.index,
        anchorItem: anchor.item,
        reason: 'autoClose',
        tooltip,
      });
    }, tooltip.autoCloseMs);

    return () => {
      clearTimeout(timer);
    };
  }, [items, onCloseRequest, tooltip]);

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
            maxWidth: tooltipMargin.maxWidth,
          },
          cornerRadiusToStyle(renderedTooltip.radius ?? DEFAULT_RADIUS),
          renderedTooltip.contentStyle,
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

function normalizeMarginValue(value: number) {
  return Math.max(0, value);
}

function findAnchor(items: readonly BottomTabItem[], anchorKey: string): Anchor | undefined {
  const index = items.findIndex((item) => item.key === anchorKey);
  const item = items[index];

  if (index < 0 || !item) {
    return undefined;
  }

  return { index, item };
}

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
  const tintColor = flattenedIconStyle?.tintColor ?? color;

  if (flattenedIconStyle) {
    delete flattenedIconStyle.tintColor;
  }

  return (
    <Image
      resizeMode="contain"
      source={icon.source}
      style={[
        styles.closeImageIcon,
        { height: size, width: size },
        flattenedIconStyle,
      ]}
      tintColor={tintColor}
    />
  );
}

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

function isTooltipPhaseConfig(
  config: Exclude<BottomTabTooltipAnimationConfig, 'none' | string>,
): config is {
  enter?: BottomTabTooltipAnimationPreset;
  exit?: BottomTabTooltipAnimationPreset;
} {
  return 'enter' in config || 'exit' in config;
}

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
