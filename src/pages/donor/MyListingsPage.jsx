import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Clock, MapPin, CheckCircle2, Trash2, Edit } from 'lucide-react';
import { MOCK_FOOD_LISTINGS } from '../../utils/mockData';

export default function MyListingsPage() {
  const [listings, setListings] = useState(MOCK_FOOD_LISTINGS);

  const handleDelete = (id) => {
    setListings((prev) => prev.filter((l) => l.id !== id));
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            My Posted Food Listings
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage surplus food items offered to the community.
          </p>
        </div>

        <Link
          to="/donor/add"
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Surplus Post</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {listings.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between"
          >
            <div className="flex gap-4">
              <img
                src={item.image}
                alt={item.title}
                className="w-24 h-24 rounded-2xl object-cover"
              />
              <div className="space-y-1">
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                  {item.category}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {item.quantity} • {item.pickupTime}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> {item.status}
              </span>

              <button
                onClick={() => handleDelete(item.id)}
                className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                title="Remove listing"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
