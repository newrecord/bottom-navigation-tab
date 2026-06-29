import type { BottomTabItem } from '../types';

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
