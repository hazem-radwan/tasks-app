import { render, screen, fireEvent } from '@testing-library/react';
import ItemDetails from './ItemDetails';

test('ItemDetails renders when item provided', () => {
  const onClose = jest.fn();
  render(<ItemDetails item={{ id: 1, title: 'A', description: 'B', status: 'active' as any }} onClose={onClose} />);
  expect(screen.getByText('A')).toBeTruthy();
  fireEvent.click(screen.getByText('Close'));
  expect(onClose).toHaveBeenCalled();
});

test('ItemDetails does not render when no item', () => {
  const { container } = render(<ItemDetails item={null} onClose={() => { }} />);
  expect(container.firstChild).toBeNull();
});
