import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useItems, useAddItem } from './useItems';

const wrapper = ({ children }: any) => {
  const qc = new QueryClient();
  return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
};

test('useItems loads data', async () => {
  const { result } = renderHook(() => useItems(), { wrapper });
  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(result.current.data?.length).toBeGreaterThan(0);
});

test('useAddItem succeeds', async () => {
  const { result } = renderHook(() => useAddItem(), { wrapper });
  const promise = result.current.mutateAsync({ title: 'A', description: 'B', status: 'active' as any });
  await expect(promise).resolves.toHaveProperty('id');
});
