import type { BottomTabItem } from '../types';

/**
 * bottom navigation item 목록이 component 계약을 만족하는지 확인합니다.
 *
 * @remarks
 * 1개 이상 5개 이하, key 존재, key uniqueness를 보장합니다. 이 검증은 layout과 active state의
 * 기준이 되는 `key`가 불안정한 상태로 렌더링되는 것을 막기 위해 렌더 초기에 수행합니다.
 */
export function validateItems(items: readonly BottomTabItem[]): void {
  if (items.length === 0) {
    throw new Error('BottomNavigationTab requires at least one item.');
  }

  if (items.length > 5) {
    throw new Error('BottomNavigationTab supports up to 5 items.');
  }

  const keys = new Set<string>();
  items.forEach((item) => {
    if (!item.key) {
      throw new Error('BottomNavigationTab item.key is required.');
    }

    if (keys.has(item.key)) {
      throw new Error(`BottomNavigationTab item.key must be unique: ${item.key}`);
    }

    keys.add(item.key);
  });
}
