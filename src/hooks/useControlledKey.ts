import { useMemo, useState } from 'react';
import type { BottomTabItem } from '../types';

type UseControlledKeyParams = {
  /** parent가 active state를 직접 제어할 때 사용하는 key입니다. */
  activeKey?: string;
  /** uncontrolled 모드에서 최초 active item으로 사용할 key입니다. */
  defaultActiveKey?: string;
  /** fallback key 계산에 사용할 item 목록입니다. */
  items: readonly BottomTabItem[];
};

/**
 * `activeKey` 존재 여부에 따라 controlled/uncontrolled active key를 통합해서 반환합니다.
 *
 * @remarks
 * `activeKey !== undefined`이면 parent가 선택 상태의 source of truth입니다. 이 경우 내부 state는
 * 보관되더라도 렌더링에는 사용되지 않습니다.
 */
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
