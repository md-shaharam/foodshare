import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Camera, Clock, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import { MOCK_CATEGORIES } from '../../utils/mockData';

export default function AddFoodListingPage() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: 'produce',
    quantity: '',
    pickupTime: '',
    description: '',
    location: '142 Elm Street, Downtown',
    dietary: ['Vegetarian'],
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      navigate('/donor/listings');
    }, 1500);
  };

  return (
    <div className="max-w-3xl space-y-6 pb-12">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase mb-2">
          <Sparkles className="w-3.5 h-3.5" /> Food Donor Portal
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Post Surplus Food Listing
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          List surplus items from your bakery, restaurant, grocery store, or home garden.
        </p>
      </div>

      {submitted ? (
        <div className="p-8 rounded-3xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mx-auto" />
          <h2 className="text-xl font-bold text-emerald-800 dark:text-emerald-200">
            Food Listing Published Successfully!
          </h2>
          <p className="text-xs text-emerald-600 dark:text-emerald-300">
            Redirecting to your listings dashboard...
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-6 shadow-sm">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Food Title / Item Description
            </label>
            <input
              type="text"
              required
              placeholder="e.g. 10 Loaves Sourdough & Pastries Box"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Food Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
              >
                {MOCK_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Quantity / Portions
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 5 kg or 12 individual boxes"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Pickup Window & Time
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Today between 5:00 PM - 7:30 PM"
              value={formData.pickupTime}
              onChange={(e) => setFormData({ ...formData, pickupTime: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Listing Details & Allergen Warnings
            </label>
            <textarea
              rows={4}
              placeholder="Describe freshness, storage conditions (refrigerated, packaged), and ingredients."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/20 transition-all"
          >
            Publish Surplus Food Listing
          </button>
        </form>
      )}
    </div>
  );
}
