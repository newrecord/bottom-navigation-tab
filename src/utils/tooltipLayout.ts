export type TooltipPlacementInput = {
  /** anchor item의 layout width입니다. */
  anchorWidth: number;
  /** anchor item의 container 기준 x 좌표입니다. */
  anchorX: number;
  /** bottom navigation container width입니다. */
  containerWidth: number;
  /** anchor center를 기준으로 edge를 의도적으로 이동할 값입니다. */
  edgeOffsetX?: number;
  /** tooltip edge width입니다. */
  edgeWidth: number;
  /** 좌우 공통 안전 여백입니다. */
  screenInset?: number;
  /** 왼쪽 안전 여백입니다. */
  screenInsetLeft?: number;
  /** 오른쪽 안전 여백입니다. */
  screenInsetRight?: number;
  /** 측정된 tooltip body width입니다. */
  tooltipWidth: number;
};

export type TooltipHorizontalMarginInput = {
  /** bottom navigation container width입니다. */
  containerWidth: number;
  /** 사용자가 요청한 왼쪽 margin입니다. */
  left: number;
  /** tooltip body가 유지해야 할 최소 width입니다. */
  minimumTooltipWidth?: number;
  /** 사용자가 요청한 오른쪽 margin입니다. */
  right: number;
};

export type TooltipHorizontalMargin = {
  /** 안전하게 보정된 왼쪽 margin입니다. */
  left: number;
  /** tooltip body에 최종 적용할 안전 maxWidth입니다. */
  maxWidth: number;
  /** 안전하게 보정된 오른쪽 margin입니다. */
  right: number;
};

export type TooltipPlacement = {
  /** container 기준 anchor center x 좌표입니다. */
  anchorCenterX: number;
  /** tooltip body 내부에서 edge 왼쪽이 시작될 x 좌표입니다. */
  edgeLeft: number;
  /** container 기준 tooltip body 왼쪽 x 좌표입니다. */
  left: number;
};

const DEFAULT_SCREEN_INSET = 4;
const DEFAULT_MINIMUM_TOOLTIP_WIDTH = 96;

/**
 * tooltip body와 edge의 x 좌표를 계산합니다.
 *
 * @remarks
 * body는 container 밖으로 나가지 않도록 clamp하지만, edge는 가능한 한 anchor center를
 * 계속 가리켜야 합니다. 그래서 body clamp 범위와 edge가 body 내부에 남는 안전 범위를
 * 분리해서 계산합니다.
 */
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

/**
 * 사용자가 지정한 tooltip 좌우 margin을 안전한 값으로 보정합니다.
 *
 * @remarks
 * margin을 과도하게 크게 입력해도 tooltip body가 최소 width보다 작아지지 않도록 좌우
 * 비율을 유지한 채 줄입니다.
 */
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

/** 값을 지정 범위 안으로 제한합니다. */
function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/** NaN, 음수, Infinity 입력이 layout 계산을 깨뜨리지 않도록 안전한 거리 값으로 변환합니다. */
function sanitizeDistance(value: number) {
  if (Number.isNaN(value) || value <= 0) {
    return 0;
  }

  if (!Number.isFinite(value)) {
    return Number.MAX_SAFE_INTEGER;
  }

  return value;
}
