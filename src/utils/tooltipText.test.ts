import { parseTooltipText } from './tooltipText';

describe('parseTooltipText', () => {
  it('여러 강조 구간을 일반 텍스트와 분리한다', () => {
    expect(parseTooltipText('{{5만원}}할인(추가{{10%}}할인)')).toEqual([
      { highlighted: true, text: '5만원' },
      { highlighted: false, text: '할인(추가' },
      { highlighted: true, text: '10%' },
      { highlighted: false, text: '할인)' },
    ]);
  });

  it('깨진 중괄호 문법은 전체를 일반 텍스트로 처리한다', () => {
    expect(parseTooltipText('{{5만원}할인')).toEqual([
      { highlighted: false, text: '{{5만원}할인' },
    ]);
  });
});
