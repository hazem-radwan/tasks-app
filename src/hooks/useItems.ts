import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchItems, createItem } from '../api/items';
import type { Item, CreateItemDTO } from '../types/item';

export const useItems = () => {
  return useQuery<Item[], Error>({
    queryKey: ['items'],
    queryFn: fetchItems,
  });
};

export const useAddItem = () => {
  const qc = useQueryClient();
  return useMutation<Item, Error, CreateItemDTO>({
    mutationFn: createItem,
    onSuccess: () => {
      // this makes the list refetch
      qc.invalidateQueries({ queryKey: ['items'] });
    },
  });
};
