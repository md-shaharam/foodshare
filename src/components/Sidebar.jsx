import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Utensils,
  PlusCircle,
  Clock,
  Heart,
  Users,
  ShieldCheck,
  Settings,
  HelpCircle,
  ChevronRight,
  Sparkles,
  BarChart3,
} from 'lucide-react';

export default function Sidebar({ role: overrideRole }) {
  const { user } = useAuth();
  const location = useLocation();

  const activeRole = overrideRole || user?.role || 'user';
  const isActive = (path) => location.pathname === path;

  // Role-specific navigation items
  const getNavItems = () => {
    switch (activeRole) {
      case 'donor':
        return [
          { label: 'Donor Analytics', path: '/donor/analytics', icon: BarChart3 },
          { label: 'Post Surplus Food', path: '/donor/add', icon: PlusCircle, highlight: true },
          { label: 'My Food Listings', path: '/donor/listings', icon: Utensils, badge: '5 Active' },
          { label: 'Donor Profile', path: '/user/profile', icon: Settings },
        ];
      case 'admin':
        return [
          { label: 'System Overview', path: '/admin/dashboard', icon: LayoutDashboard },
          { label: 'Manage Donors & Users', path: '/admin/users', icon: Users, badge: '5 Users' },
          { label: 'Audit Listings', path: '/admin/listings', icon: ShieldCheck, badge: 'Mod Mode' },
          { label: 'Admin Settings', path: '/user/profile', icon: Settings },
        ];
      case 'user':
      default:
        return [
          { label: 'User Dashboard', path: '/user/dashboard', icon: LayoutDashboard, highlight: true },
          { label: 'Browse Food Listings', path: '/user/browse', icon: Utensils },
          { label: 'My Food Claims', path: '/user/claims', icon: Clock, badge: '2 Active' },
          { label: 'Saved Favorites', path: '/user/browse', icon: Heart },
          { label: 'Impact & Profile', path: '/user/profile', icon: Settings },
        ];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="w-full md:w-64 shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 flex flex-col justify-between p-4 transition-colors duration-300">
      <div className="space-y-6">
        
        {/* Role Header Banner */}
        <div className={`p-3.5 rounded-2xl border ${
          activeRole === 'donor'
            ? 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/50'
            : activeRole === 'admin'
            ? 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/50'
            : 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/50'
        }`}>
          <div className="flex items-center gap-3">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-10 h-10 rounded-xl object-cover ring-2 ring-emerald-500/30"
            />
            <div className="overflow-hidden">
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                {user.name}
              </h4>
              <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider ${
                activeRole === 'donor'
                  ? 'text-rose-600 dark:text-rose-400'
                  : activeRole === 'admin'
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-emerald-600 dark:text-emerald-400'
              }`}>
                <Sparkles className="w-2.5 h-2.5" /> {activeRole} Portal
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {activeRole} Controls
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20 font-semibold'
                      : item.highlight
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 font-semibold hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

      </div>

      {/* Sidebar Footer Support Widget */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 mt-6 md:mt-0">
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-emerald-500" />
            <span>Support & Safety</span>
          </div>
          <ChevronRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </aside>
  );
}
