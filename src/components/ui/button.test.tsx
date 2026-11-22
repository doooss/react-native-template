// docs/specs/components/button.md
import { fireEvent, render, screen } from '@testing-library/react-native';

import { Button } from './button';

describe('Button', () => {
  it('ignores presses while loading and keeps its accessible name', async () => {
    const onPress = jest.fn();
    await render(
      <Button loading onPress={onPress}>
        저장
      </Button>,
    );

    // 스피너로 바뀌어도 스크린 리더 이름은 라벨 그대로
    await fireEvent.press(screen.getByRole('button', { name: '저장' }));
    expect(onPress).not.toHaveBeenCalled();
  });
});
