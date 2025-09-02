import React from 'react';
import type { Item } from '../types/item';

interface Props { item: Item | null; onClose: () => void; }

const ItemDetails: React.FC<Props> = ({ item, onClose }) => {
  if (!item) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl">
        <h2 className="text-2xl font-bold mb-2">{item.title}</h2>
        <p className="text-gray-700">{item.description}</p>
        <p className="mt-3 text-sm">Status: <b>{item.status}</b></p>
        <div className="mt-6 flex justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;
