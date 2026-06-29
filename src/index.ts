import * as React from 'react';
import type { BottomNavigationTabProps } from './types';

type BottomNavigationTabComponent = typeof import('./BottomNavigationTab').BottomNavigationTab;
type BottomNavigationTabModule = {
  BottomNavigationTab: BottomNavigationTabComponent;
};

declare const require: (moduleName: string) => BottomNavigationTabModule;

let bottomNavigationTabModule: BottomNavigationTabModule | undefined;

/**
 * package `main`을 Node에서 `require`할 때 React Native entry가 즉시 평가되지 않도록
 * 실제 component module loading을 첫 렌더 시점까지 지연합니다.
 *
 * @remarks
 * React Native package는 일반 Node 환경에서 Flow syntax를 포함할 수 있으므로, publish된
 * `dist/index.js` 자체는 load 가능해야 하고 native module 접근은 app runtime에서 일어나야 합니다.
 */
function getBottomNavigationTabModule() {
  bottomNavigationTabModule ??= require('./BottomNavigationTab');
  return bottomNavigationTabModule;
}

/**
 * React Native와 Expo 앱에서 사용하는 Bottom Navigation Tab component입니다.
 *
 * @remarks
 * public API는 이 wrapper를 통해 노출되지만 실제 구현은 lazy loading됩니다. 사용자 입장에서는
 * `import { BottomNavigationTab }` 방식으로 일반 component처럼 사용할 수 있습니다.
 *
 * @example
 * ```tsx
 * <BottomNavigationTab items={items} activeKey={activeKey} onChange={setActiveKey} />
 * ```
 */
export function BottomNavigationTab(props: BottomNavigationTabProps) {
  const Component = getBottomNavigationTabModule().BottomNavigationTab;
  return React.createElement(Component, props);
}

export type {
  BottomNavigationTabProps,
  BottomTabAnimationConfig,
  BottomTabAnimationPreset,
  BottomTabIconSource,
  BottomTabItem,
  BottomTabRenderState,
  BottomTabTooltipAnimationConfig,
  BottomTabTooltipAnimationPreset,
  BottomTabTooltipClosePayload,
  BottomTabTooltipCloseIconRenderState,
  BottomTabTooltipCloseIconSource,
  BottomTabTooltipCloseReason,
  BottomTabTooltipPressPayload,
  BottomTabTooltipState,
  SvgLikeIconProps,
  CornerRadius,
  EdgeInsets,
} from './types';
