import React, { useState } from 'react';
import { MOCK_FOOD_LISTINGS } from '../../utils/mockData';
import { ShieldCheck, Trash2 } from 'lucide-react';

export default function ManageListingsPage() {
  const [items, setItems] = useState(MOCK_FOOD_LISTINGS);

  const removeListing = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Audit & Moderate Food Listings
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Ensure safety compliance and accurate food descriptions.
        </p>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <img src={item.image} alt={item.title} className="w-14 h-14 rounded-xl object-cover" />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs text-slate-500">By {item.donorName} • {item.quantity}</p>
              </div>
            </div>

            <button
              onClick={() => removeListing(item.id)}
              className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl"
              title="Remove listing"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
