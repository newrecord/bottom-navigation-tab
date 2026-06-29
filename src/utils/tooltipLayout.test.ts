import {
  getSafeTooltipHorizontalMargin,
  getTooltipPlacement,
} from './tooltipLayout';

type PlacementCase = {
  anchorWidth: number;
  anchorX: number;
  containerWidth: number;
  edgeOffsetX?: number;
  edgeWidth: number;
  marginLeft: number;
  marginRight: number;
  tooltipWidth: number;
};

function expectTailCentered({
  anchorWidth,
  anchorX,
  containerWidth,
  edgeOffsetX = 0,
  edgeWidth,
  marginLeft,
  marginRight,
  tooltipWidth,
}: PlacementCase) {
  const safeMargin = getSafeTooltipHorizontalMargin({
    containerWidth,
    left: marginLeft,
    minimumTooltipWidth: Math.max(96, edgeWidth),
    right: marginRight,
  });
  const measuredTooltipWidth = Math.min(tooltipWidth, safeMargin.maxWidth);
  const placement = getTooltipPlacement({
    anchorWidth,
    anchorX,
    containerWidth,
    edgeOffsetX,
    edgeWidth,
    screenInsetLeft: safeMargin.left,
    screenInsetRight: safeMargin.right,
    tooltipWidth: measuredTooltipWidth,
  });
  const expectedEdgeCenter = placement.anchorCenterX + edgeOffsetX;
  const actualEdgeCenter = placement.left + placement.edgeLeft + edgeWidth / 2;

  expect(actualEdgeCenter).toBeCloseTo(expectedEdgeCenter, 5);
  expect(placement.left).toBeGreaterThanOrEqual(0);
  expect(placement.left + measuredTooltipWidth).toBeLessThanOrEqual(containerWidth);
  expect(placement.edgeLeft).toBeGreaterThanOrEqual(0);
  expect(placement.edgeLeft + edgeWidth).toBeLessThanOrEqual(measuredTooltipWidth);

  return {
    measuredTooltipWidth,
    placement,
    safeMargin,
  };
}

describe('getTooltipPlacement', () => {
  it('첫 번째 탭에서 tooltip body가 왼쪽 밖으로 나가지 않는다', () => {
    const edgeWidth = 14;
    const placement = getTooltipPlacement({
      anchorWidth: 40,
      anchorX: 0,
      containerWidth: 320,
      edgeWidth,
      tooltipWidth: 180,
    });

    expect(placement.left).toBe(4);
    expect(placement.edgeLeft).toBeGreaterThanOrEqual(0);
    expect(placement.left + placement.edgeLeft + edgeWidth / 2).toBe(
      placement.anchorCenterX,
    );
  });

  it('마지막 탭에서 body는 clamp되고 edge는 anchor 방향으로 이동한다', () => {
    const edgeWidth = 14;
    const placement = getTooltipPlacement({
      anchorWidth: 40,
      anchorX: 280,
      containerWidth: 320,
      edgeWidth,
      tooltipWidth: 180,
    });

    expect(placement.left).toBe(136);
    expect(placement.edgeLeft).toBeLessThanOrEqual(166);
    expect(placement.left + placement.edgeLeft + edgeWidth / 2).toBe(
      placement.anchorCenterX,
    );
  });

  it('edge offset을 anchor 기준 위치 계산에 반영한다', () => {
    const withoutOffset = getTooltipPlacement({
      anchorWidth: 40,
      anchorX: 140,
      containerWidth: 320,
      edgeWidth: 14,
      tooltipWidth: 120,
    });
    const withOffset = getTooltipPlacement({
      anchorWidth: 40,
      anchorX: 140,
      containerWidth: 320,
      edgeOffsetX: 10,
      edgeWidth: 14,
      tooltipWidth: 120,
    });

    expect(withOffset.edgeLeft).toBe(withoutOffset.edgeLeft + 10);
  });

  it('screen inset을 0으로 설정하면 body가 컨테이너 가장자리에 붙을 수 있다', () => {
    const edgeWidth = 14;
    const placement = getTooltipPlacement({
      anchorWidth: 40,
      anchorX: 0,
      containerWidth: 320,
      edgeWidth,
      screenInsetLeft: 0,
      screenInsetRight: 0,
      tooltipWidth: 180,
    });

    expect(placement.left).toBe(0);
    expect(placement.left + placement.edgeLeft + edgeWidth / 2).toBe(
      placement.anchorCenterX,
    );
  });

  it('screen inset이 anchor 중앙보다 커도 margin을 자동 보정해 edge가 body와 분리되지 않는다', () => {
    const edgeWidth = 14;
    const placement = getTooltipPlacement({
      anchorWidth: 40,
      anchorX: 0,
      containerWidth: 320,
      edgeWidth,
      screenInsetLeft: 32,
      screenInsetRight: 32,
      tooltipWidth: 180,
    });

    expect(placement.left).toBe(13);
    expect(placement.edgeLeft).toBe(0);
    expect(placement.left + placement.edgeLeft + edgeWidth / 2).toBe(
      placement.anchorCenterX,
    );
  });

  it('과도하게 큰 margin은 tooltip 최소 폭을 유지하도록 자동 축소한다', () => {
    const safeMargin = getSafeTooltipHorizontalMargin({
      containerWidth: 320,
      left: 9999,
      right: 9999,
    });

    expect(safeMargin.left).toBe(112);
    expect(safeMargin.right).toBe(112);
    expect(safeMargin.maxWidth).toBe(96);
  });

  it('Infinity나 음수 margin이 들어와도 안전한 margin으로 정규화한다', () => {
    const safeMargin = getSafeTooltipHorizontalMargin({
      containerWidth: 320,
      left: Number.POSITIVE_INFINITY,
      right: -20,
    });

    expect(safeMargin.left).toBe(224);
    expect(safeMargin.right).toBe(0);
    expect(safeMargin.maxWidth).toBe(96);
  });

  it.each([
    {
      label: '첫 번째 tab, margin 0',
      anchorX: 0,
      marginLeft: 0,
      marginRight: 0,
      tooltipWidth: 180,
    },
    {
      label: '마지막 tab, margin 0',
      anchorX: 280,
      marginLeft: 0,
      marginRight: 0,
      tooltipWidth: 180,
    },
    {
      label: '중앙 tab, 일반 margin',
      anchorX: 140,
      marginLeft: 24,
      marginRight: 24,
      tooltipWidth: 120,
    },
    {
      label: '첫 번째 tab, 과도한 좌우 margin',
      anchorX: 0,
      marginLeft: 9999,
      marginRight: 9999,
      tooltipWidth: 180,
    },
    {
      label: '마지막 tab, 과도한 right margin',
      anchorX: 280,
      marginLeft: 0,
      marginRight: 9999,
      tooltipWidth: 180,
    },
    {
      label: '중앙 tab, tooltip이 container보다 넓은 경우',
      anchorX: 140,
      marginLeft: 16,
      marginRight: 16,
      tooltipWidth: 400,
    },
  ])('$label에서도 edge는 anchor 중앙에 위치한다', (testCase) => {
    expectTailCentered({
      anchorWidth: 40,
      containerWidth: 320,
      edgeWidth: 14,
      ...testCase,
    });
  });

  it('edge offset은 margin 보정 후에도 anchor 기준 위치에 반영된다', () => {
    const { placement } = expectTailCentered({
      anchorWidth: 40,
      anchorX: 140,
      containerWidth: 320,
      edgeOffsetX: 10,
      edgeWidth: 14,
      marginLeft: 9999,
      marginRight: 9999,
      tooltipWidth: 180,
    });

    expect(placement.left + placement.edgeLeft + 7).toBe(
      placement.anchorCenterX + 10,
    );
  });
});
