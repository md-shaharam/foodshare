import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Award, Heart, Leaf, Shield, CheckCircle } from 'lucide-react';

export default function UserProfilePage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 pb-12">
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center gap-6">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-24 h-24 rounded-2xl object-cover ring-4 ring-emerald-500/20"
        />
        <div className="space-y-1 text-center sm:text-left">
          <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full uppercase">
            <CheckCircle className="w-3 h-3" /> Verified Member
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {user.name}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {user.email} • Joined February 2026
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-1">
          <Award className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mx-auto" />
          <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
            {user.impactScore} pts
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Eco Impact Score</div>
        </div>

        <div className="p-5 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 text-center space-y-1">
          <Heart className="w-6 h-6 text-teal-600 dark:text-teal-400 mx-auto" />
          <div className="text-2xl font-extrabold text-teal-700 dark:text-teal-300">
            {user.mealsShared}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Meals Rescued</div>
        </div>

        <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-center space-y-1">
          <Leaf className="w-6 h-6 text-amber-600 dark:text-amber-400 mx-auto" />
          <div className="text-2xl font-extrabold text-amber-700 dark:text-amber-300">
            34.5 kg
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">CO2 Offset</div>
        </div>
      </div>
    </div>
  );
}
