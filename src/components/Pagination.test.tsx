import { render, screen, fireEvent } from '@testing-library/react';
import Pagination from './Pagination';

test('Pagination renders pages and navigates', () => {
  const onPage = jest.fn();
  render(<Pagination total={20} perPage={5} currentPage={1} onPageChange={onPage} />);
  fireEvent.click(screen.getByText('2'));
  expect(onPage).toHaveBeenCalledWith(2);
});
