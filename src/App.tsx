import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AddItemForm from './components/AddItemForm';
import ItemList from './components/ItemList';
import ItemDetails from './components/ItemDetails';
import type { Item } from './types/item';
import './index.css';

const qc = new QueryClient();

const App: React.FC = () => {
  const [selected, setSelected] = useState<Item | null>(null);
  return (
    <QueryClientProvider client={qc}>
      <div className="min-h-screen bg-gray-100 py-10 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-6">📊 Dashboard</h1>
          <AddItemForm />
          <ItemList onSelect={setSelected} />
        </div>
      </div>
      <ItemDetails item={selected} onClose={() => setSelected(null)} />
    </QueryClientProvider>
  );
};

export default App;
