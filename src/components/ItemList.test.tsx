import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ItemList from './ItemList';

test('ItemList loads and shows items', async () => {
  const qc = new QueryClient();
  render(<QueryClientProvider client={qc}><ItemList onSelect={() => { }} /></QueryClientProvider>);
  await waitFor(() => expect(screen.getByText('First Item')).toBeTruthy());
});
