import React from 'react';
import type { Item } from '../types/item';

interface Props { item: Item; onClick: () => void; }

const ItemCard: React.FC<Props> = ({ item, onClick }) => (
  <button
    onClick={onClick}
    className="text-left w-full p-4 rounded-xl bg-white border hover:shadow transition"
  >
    <div className="flex items-start justify-between">
      <h3 className="font-semibold text-lg">{item.title}</h3>
      <span className="text-xs px-2 py-1 rounded bg-gray-100">{item.status}</span>
    </div>
    <p className="text-sm text-gray-600 mt-1">{item.description}</p>
  </button>
);

export default ItemCard;
