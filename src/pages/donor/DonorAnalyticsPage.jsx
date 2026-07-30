import React from 'react';
import { TrendingUp, Scale, Leaf, Heart, Award } from 'lucide-react';

export default function DonorAnalyticsPage() {
  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Donor Impact & Analytics
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Track how your business or household surplus is helping the environment.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <Scale className="w-6 h-6 text-emerald-500" />
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
            184 kg
          </div>
          <div className="text-xs text-slate-500">Total Food Rescued</div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <Heart className="w-6 h-6 text-rose-500" />
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
            340
          </div>
          <div className="text-xs text-slate-500">Meals Served</div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <Leaf className="w-6 h-6 text-teal-500" />
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
            462 kg
          </div>
          <div className="text-xs text-slate-500">CO2 Emissions Prevented</div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <Award className="w-6 h-6 text-amber-500" />
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
            4.9 ★
          </div>
          <div className="text-xs text-slate-500">Donor Community Score</div>
        </div>
      </div>
    </div>
  );
}
