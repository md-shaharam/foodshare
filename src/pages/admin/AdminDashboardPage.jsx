import React from 'react';
import { ShieldCheck, Users, Utensils, AlertTriangle, TrendingUp } from 'lucide-react';
import { MOCK_ADMIN_USERS } from '../../utils/mockData';

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6 pb-12">
      <div className="p-6 rounded-3xl bg-slate-900 text-white space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase">
          <ShieldCheck className="w-4 h-4" /> System Admin Control Panel
        </div>
        <h1 className="text-3xl font-extrabold">Network Overview</h1>
        <p className="text-xs text-slate-400">
          Monitor community activity, audit food listings, and verify organizations.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <Users className="w-5 h-5 text-emerald-500" />
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">1,850</div>
          <div className="text-xs text-slate-500">Registered Donors & Users</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <Utensils className="w-5 h-5 text-teal-500" />
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">48,500</div>
          <div className="text-xs text-slate-500">Total Food Items Distributed</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <AlertTriangle className="w-5 h-5 text-amber-500" />
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">3</div>
          <div className="text-xs text-slate-500">Pending Org Verifications</div>
        </div>
      </div>
    </div>
  );
}
