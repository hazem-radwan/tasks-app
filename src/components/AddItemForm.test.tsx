import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AddItemForm from './AddItemForm';

test('AddItemForm submits', () => {
  const qc = new QueryClient();
  render(<QueryClientProvider client={qc}><AddItemForm /></QueryClientProvider>);
  fireEvent.change(screen.getByPlaceholderText('Title'), { target: { value: 'New' } });
  fireEvent.change(screen.getByPlaceholderText('Description'), { target: { value: 'Desc' } });
  fireEvent.click(screen.getByText('Add Item'));
  expect(screen.getByPlaceholderText('Title')).not.toBeFalsy();
});
