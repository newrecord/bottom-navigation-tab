export type TooltipTextSegment = {
  /** true이면 `highlightTextStyle`을 적용할 segment입니다. */
  highlighted: boolean;
  /** 렌더링할 text 조각입니다. */
  text: string;
};

/**
 * tooltip text의 `{{강조}}` 구간을 일반/강조 segment로 분리합니다.
 *
 * @remarks
 * 문법이 깨진 입력은 throw하지 않고 전체 문자열을 일반 segment 하나로 반환합니다. 사용자가
 * remote config나 CMS에서 잘못된 문구를 내려도 UI가 crash하지 않게 하기 위한 정책입니다.
 */
export function parseTooltipText(input: string): TooltipTextSegment[] {
  if (!input) {
    return [];
  }

  const segments: TooltipTextSegment[] = [];
  let cursor = 0;

  while (cursor < input.length) {
    const nextOpen = input.indexOf('{{', cursor);
    const nextClose = input.indexOf('}}', cursor);

    if (nextOpen === -1) {
      if (nextClose !== -1) {
        return [{ highlighted: false, text: input }];
      }

      pushSegment(segments, false, input.slice(cursor));
      break;
    }

    if (nextClose !== -1 && nextClose < nextOpen) {
      return [{ highlighted: false, text: input }];
    }

    const close = input.indexOf('}}', nextOpen + 2);
    if (close === -1) {
      return [{ highlighted: false, text: input }];
    }

    const highlightedText = input.slice(nextOpen + 2, close);
    if (!highlightedText || highlightedText.includes('{{')) {
      return [{ highlighted: false, text: input }];
    }

    pushSegment(segments, false, input.slice(cursor, nextOpen));
    pushSegment(segments, true, highlightedText);
    cursor = close + 2;
  }

  return segments;
}

/** 빈 문자열 segment는 렌더링하지 않도록 필터링하면서 segment를 추가합니다. */
function pushSegment(
  segments: TooltipTextSegment[],
  highlighted: boolean,
  text: string,
) {
  if (!text) {
    return;
  }

  segments.push({ highlighted, text });
}
