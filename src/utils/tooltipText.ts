export type TooltipTextSegment = {
  highlighted: boolean;
  text: string;
};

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
