import { useMemo, useState } from 'react';
import type { BottomTabItem } from '../types';

type UseControlledKeyParams = {
  activeKey?: string;
  defaultActiveKey?: string;
  items: readonly BottomTabItem[];
};

export function useControlledKey({
  activeKey,
  defaultActiveKey,
  items,
}: UseControlledKeyParams) {
  const fallbackKey = useMemo(() => {
    return defaultActiveKey ?? items[0]?.key;
  }, [defaultActiveKey, items]);
  const [internalKey, setInternalKey] = useState(fallbackKey);
  const currentKey = activeKey ?? internalKey;

  return {
    currentKey,
    setInternalKey,
    controlled: activeKey !== undefined,
  };
}
