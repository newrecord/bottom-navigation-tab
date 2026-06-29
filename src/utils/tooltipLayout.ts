export type TooltipPlacementInput = {
  anchorWidth: number;
  anchorX: number;
  containerWidth: number;
  edgeOffsetX?: number;
  edgeWidth: number;
  screenInset?: number;
  screenInsetLeft?: number;
  screenInsetRight?: number;
  tooltipWidth: number;
};

export type TooltipHorizontalMarginInput = {
  containerWidth: number;
  left: number;
  minimumTooltipWidth?: number;
  right: number;
};

export type TooltipHorizontalMargin = {
  left: number;
  maxWidth: number;
  right: number;
};

export type TooltipPlacement = {
  anchorCenterX: number;
  edgeLeft: number;
  left: number;
};

const DEFAULT_SCREEN_INSET = 4;
const DEFAULT_MINIMUM_TOOLTIP_WIDTH = 96;

export function getTooltipPlacement({
  anchorWidth,
  anchorX,
  containerWidth,
  edgeOffsetX = 0,
  edgeWidth,
  screenInset = DEFAULT_SCREEN_INSET,
  screenInsetLeft = screenInset,
  screenInsetRight = screenInset,
  tooltipWidth,
}: TooltipPlacementInput): TooltipPlacement {
  const anchorCenterX = anchorX + anchorWidth / 2;

  if (containerWidth <= 0 || tooltipWidth <= 0) {
    return {
      anchorCenterX,
      edgeLeft: 0,
      left: 0,
    };
  }

  const minLeft = sanitizeDistance(screenInsetLeft);
  const maxLeft = Math.max(
    minLeft,
    containerWidth - tooltipWidth - sanitizeDistance(screenInsetRight),
  );
  const centeredLeft = anchorCenterX - tooltipWidth / 2;
  const preferredLeft = clamp(centeredLeft, minLeft, maxLeft);
  const targetEdgeCenterX = anchorCenterX + edgeOffsetX;
  const containerMinLeft = 0;
  const containerMaxLeft = Math.max(containerMinLeft, containerWidth - tooltipWidth);
  const edgeSafeMinLeft = targetEdgeCenterX - tooltipWidth + edgeWidth / 2;
  const edgeSafeMaxLeft = targetEdgeCenterX - edgeWidth / 2;
  const safeMinLeft = Math.max(containerMinLeft, edgeSafeMinLeft);
  const safeMaxLeft = Math.min(containerMaxLeft, edgeSafeMaxLeft);
  const left =
    safeMinLeft <= safeMaxLeft
      ? clamp(preferredLeft, safeMinLeft, safeMaxLeft)
      : clamp(preferredLeft, containerMinLeft, containerMaxLeft);
  const edgeCenterX = targetEdgeCenterX - left;

  return {
    anchorCenterX,
    edgeLeft: edgeCenterX - edgeWidth / 2,
    left,
  };
}

export function getSafeTooltipHorizontalMargin({
  containerWidth,
  left,
  minimumTooltipWidth = DEFAULT_MINIMUM_TOOLTIP_WIDTH,
  right,
}: TooltipHorizontalMarginInput): TooltipHorizontalMargin {
  const safeContainerWidth = sanitizeDistance(containerWidth);

  if (safeContainerWidth <= 0) {
    return {
      left: 0,
      maxWidth: 0,
      right: 0,
    };
  }

  const safeMinimumWidth = Math.min(
    safeContainerWidth,
    sanitizeDistance(minimumTooltipWidth),
  );
  const maxTotalMargin = Math.max(safeContainerWidth - safeMinimumWidth, 0);
  const requestedLeft = sanitizeDistance(left);
  const requestedRight = sanitizeDistance(right);
  const requestedTotal = requestedLeft + requestedRight;

  if (requestedTotal <= maxTotalMargin) {
    return {
      left: requestedLeft,
      maxWidth: safeContainerWidth - requestedTotal,
      right: requestedRight,
    };
  }

  if (requestedTotal <= 0) {
    return {
      left: 0,
      maxWidth: safeContainerWidth,
      right: 0,
    };
  }

  const leftRatio = requestedLeft / requestedTotal;
  const safeLeft = maxTotalMargin * leftRatio;
  const safeRight = maxTotalMargin - safeLeft;

  return {
    left: safeLeft,
    maxWidth: safeContainerWidth - safeLeft - safeRight,
    right: safeRight,
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function sanitizeDistance(value: number) {
  if (Number.isNaN(value) || value <= 0) {
    return 0;
  }

  if (!Number.isFinite(value)) {
    return Number.MAX_SAFE_INTEGER;
  }

  return value;
}
