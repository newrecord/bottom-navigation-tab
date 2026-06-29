import React from 'react';
import { render } from '@testing-library/react-native';
import { TabIcon } from './TabIcon';

describe('TabIcon', () => {
  it('image style 원본 tintColor를 변경하지 않는다', () => {
    const imageStyle = {
      opacity: 0.7,
      tintColor: '#2563EB',
    };

    render(
      <TabIcon
        icon={{
          source: { uri: 'tab-icon' },
          type: 'image',
        }}
        imageStyle={imageStyle}
        state={{
          active: true,
          color: '#2563EB',
          disabled: false,
          index: 0,
          item: {
            key: 'home',
            label: 'Home',
          },
          size: 24,
        }}
      />,
    );

    expect(imageStyle).toEqual({
      opacity: 0.7,
      tintColor: '#2563EB',
    });
  });
});
