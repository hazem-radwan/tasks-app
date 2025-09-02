import { fetchItems, createItem } from './items';

test('fetchItems returns mock list', async () => {
  const items = await fetchItems();
  expect(items.length).toBeGreaterThan(0);
  expect(items[0]).toHaveProperty('title');
});

test('createItem returns created item with id', async () => {
  const created = await createItem({ title: 'X', description: 'Y', status: 'active' as any });
  expect(created.id).toBeDefined();
  expect(created.title).toBe('X');
});
