import React, { useMemo, useState } from 'react';
import { useItems } from '../hooks/useItems';
import ItemCard from './ItemCard';
import Pagination from './Pagination';
import type { Item } from '../types/item';

const PER_PAGE = 5;

const ItemList: React.FC<{ onSelect: (i: Item) => void }> = ({ onSelect }) => {
  const { data, isLoading, isError, error } = useItems();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  const items = data ?? [];

  const filtered = useMemo(() => {
    return items.filter(it => {
      const matchTitle = it.title.toLowerCase().includes(search.toLowerCase());
      const matchStatus = status ? it.status === status : true;
      return matchTitle && matchStatus;
    });
  }, [items, search, status]);

  const pageItems = filtered.slice((page - 1) * PER_PAGE, (page) * PER_PAGE);

  if (isLoading) return <div className="text-center py-10">Loading...</div>;
  if (isError) return <div className="text-center text-red-600 py-10">Failed to load items</div>;

  return (
    <div className="bg-white border rounded-2xl m-auto p-6 max-w-xl w-full shadow-sm">
      <div className="flex gap-3 mb-4">
        <input
          className="border rounded p-2 flex-1"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => { setPage(1); setSearch(e.target.value); }}
        />
        <select
          className="border rounded p-2"
          value={status}
          onChange={(e) => { setPage(1); setStatus(e.target.value); }}
        >
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {pageItems.length === 0 ? (
        <div className="text-center text-gray-500 py-8">No items found.</div>
      ) : (
        <div className="grid gap-2">
          {pageItems.map((it) => (
            <ItemCard key={it.id} item={it} onClick={() => onSelect(it)} />
          ))}
        </div>
      )}

      <Pagination
        total={filtered.length}
        perPage={PER_PAGE}
        currentPage={page}
        onPageChange={setPage}
      />
    </div>
  );
};

export default ItemList;
