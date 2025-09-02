import { render, screen, fireEvent } from '@testing-library/react';
import ItemCard from './ItemCard';

test('ItemCard displays content and handles click', () => {
  const onClick = jest.fn();
  render(<ItemCard item={{ id: 1, title: 'T', description: 'D', status: 'active' as any }} onClick={onClick} />);
  expect(screen.getByText('T')).toBeTruthy();
  fireEvent.click(screen.getByText('T'));
  expect(onClick).toHaveBeenCalled();
});
