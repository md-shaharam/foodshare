import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Utensils,
  Clock,
  CheckCircle2,
  Bell,
  MapPin,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  ShoppingBag,
  ChevronRight,
  Heart,
} from 'lucide-react';
import { MOCK_FOOD_LISTINGS } from '../../utils/mockData';

export default function UserDashboardPage() {
  const { user } = useAuth();
  const [claimedState, setClaimedState] = useState({});

  // Dummy Data for Dashboard Cards
  const nearbyFoods = MOCK_FOOD_LISTINGS.slice(0, 3);

  const pendingRequests = [
    {
      id: 'req-101',
      title: 'Organic Apples & Citrus Basket',
      donor: 'Harvest Hill Farm',
      pickupTime: 'Today, 4:00 PM - 7:00 PM',
      pin: 'FS-9842',
      status: 'Ready for Pickup',
      location: '142 Elm Street, Downtown',
      image: MOCK_FOOD_LISTINGS[0].image,
    },
    {
      id: 'req-102',
      title: 'Mediterranean Veggie Catering Bowls',
      donor: 'Olive Tree Bistro',
      pickupTime: 'Today before 8:00 PM',
      pin: 'FS-3104',
      status: 'Confirmed by Donor',
      location: '55 Corporate Plaza',
      image: MOCK_FOOD_LISTINGS[2].image,
    },
  ];

  const completedPickups = [
    {
      id: 'pick-201',
      title: 'Artisan Sourdough & Croissants',
      donor: 'Golden Crust Bakery',
      date: 'Yesterday at 6:15 PM',
      rating: 5,
      image: MOCK_FOOD_LISTINGS[1].image,
    },
    {
      id: 'pick-202',
      title: 'Whole Milk & Yogurt Pack',
      donor: 'Valley Fresh Market',
      date: 'July 28, 2026',
      rating: 5,
      image: MOCK_FOOD_LISTINGS[3].image,
    },
    {
      id: 'pick-203',
      title: 'Organic Vegetable Soup Portions',
      donor: 'Community Pantry Kitchen',
      date: 'July 25, 2026',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=300',
    },
  ];

  const notifications = [
    {
      id: 'notif-1',
      title: 'New Surplus Drop Nearby!',
      message: 'Golden Crust Bakery posted 8 fresh sourdough loaves 0.8 miles away.',
      time: '12 mins ago',
      type: 'alert',
      unread: true,
    },
    {
      id: 'notif-2',
      title: 'Pickup Confirmed',
      message: 'Harvest Hill Farm confirmed your claim. Security PIN: FS-9842.',
      time: '1 hour ago',
      type: 'success',
      unread: true,
    },
    {
      id: 'notif-3',
      title: 'Eco Milestone Achieved! 🎉',
      message: 'You have offset over 34 kg of carbon emissions this month.',
      time: '1 day ago',
      type: 'impact',
      unread: false,
    },
  ];

  const handleClaimQuick = (id) => {
    setClaimedState((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Recipient Dashboard
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Hello, {user.name}! 👋
            </h1>
            <p className="text-emerald-100 text-sm max-w-xl">
              Here is your food rescue overview. You have rescued <span className="font-bold text-white">{user.mealsShared} meals</span> and accumulated <span className="font-bold text-white">{user.impactScore} eco points</span>!
            </p>
          </div>

          <Link
            to="/user/browse"
            className="px-6 py-3.5 rounded-2xl bg-white text-emerald-800 font-extrabold text-xs shadow hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2 shrink-0"
          >
            <Utensils className="w-4 h-4" />
            <span>Browse All Surplus Food</span>
          </Link>
        </div>
      </div>

      {/* Grid of 4 Dashboard Feature Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* CARD 1: NEARBY FOODS */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Nearby Foods
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Available within 2 miles
                  </p>
                </div>
              </div>

              <Link
                to="/user/browse"
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
              >
                <span>View All</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* List */}
            <div className="space-y-3">
              {nearbyFoods.map((item) => {
                const isClaimed = claimedState[item.id];
                return (
                  <Link
                     to={`/user/food/${item.id}`}
                     key={item.id}
                     className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/50 flex items-center justify-between gap-3 hover:border-emerald-500/40 hover:shadow-sm transition-all group"
                   >
                     <div className="flex items-center gap-3 min-w-0">
                       <img
                         src={item.image}
                         alt={item.title}
                         className="w-14 h-14 rounded-xl object-cover shrink-0 group-hover:scale-105 transition-transform duration-300"
                       />
                       <div className="min-w-0 space-y-0.5">
                         <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                           {item.title}
                         </h4>
                         <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                           <span className="flex items-center gap-0.5">
                             <MapPin className="w-3 h-3 text-emerald-500" />
                             {item.distance}
                           </span>
                           <span>• {item.donorName}</span>
                         </div>
                       </div>
                     </div>

                     <button
                       onClick={(e) => { e.preventDefault(); handleClaimQuick(item.id); }}
                       disabled={isClaimed}
                       className={`px-3 py-1.5 rounded-xl text-[11px] font-bold shrink-0 transition-all ${
                         isClaimed
                           ? 'bg-slate-200 dark:bg-slate-700 text-slate-500 cursor-not-allowed'
                           : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
                       }`}
                     >
                       {isClaimed ? 'Claimed ✓' : 'Claim'}
                     </button>
                   </Link>
                );
              })}
            </div>
          </div>

          <div className="pt-2 text-center text-xs text-slate-500">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">3 new drops</span> added in the last 30 minutes.
          </div>
        </div>

        {/* CARD 2: PENDING REQUESTS */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Pending Requests
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Active claims awaiting pickup
                  </p>
                </div>
              </div>

              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                2 Active
              </span>
            </div>

            {/* Pending List */}
            <div className="space-y-3">
              {pendingRequests.map((req) => (
                <div
                  key={req.id}
                  className="p-4 rounded-2xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/40 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex gap-3">
                      <img
                        src={req.image}
                        alt={req.title}
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                          {req.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {req.donor} • {req.location}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-amber-200/40 dark:border-amber-800/30 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 font-medium">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      <span>{req.pickupTime}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-slate-400 uppercase font-bold">PIN:</span>
                      <span className="font-black text-amber-600 dark:text-amber-400 tracking-wider">
                        {req.pin}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link
            to="/user/claims"
            className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-800 dark:text-slate-200 text-xs font-bold text-center block transition-colors"
          >
            Manage All Active Claims
          </Link>
        </div>

        {/* CARD 3: COMPLETED PICKUPS */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Completed Pickups
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Your history of rescued meals
                  </p>
                </div>
              </div>

              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300">
                28 Total
              </span>
            </div>

            {/* List */}
            <div className="space-y-3">
              {completedPickups.map((pick) => (
                <div
                  key={pick.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/50 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={pick.image}
                      alt={pick.title}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        {pick.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Donor: {pick.donor}
                      </p>
                    </div>
                  </div>

                  <div className="text-right text-[11px] text-slate-400">
                    <div>{pick.date}</div>
                    <div className="text-emerald-600 dark:text-emerald-400 font-bold">Completed ✓</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
            <Heart className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>Thank you for keeping 28 meals out of landfills!</span>
          </div>
        </div>

        {/* CARD 4: NOTIFICATIONS */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Notifications
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Community drops & status alerts
                  </p>
                </div>
              </div>

              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                2 New
              </span>
            </div>

            {/* Notifications List */}
            <div className="space-y-3">
              {notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-3.5 rounded-2xl border transition-colors ${
                    notif.unread
                      ? 'bg-indigo-50/40 dark:bg-indigo-950/20 border-indigo-200/60 dark:border-indigo-800/40'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-700/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      {notif.unread && (
                        <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0"></span>
                      )}
                      {notif.title}
                    </h4>
                    <span className="text-[10px] text-slate-400 whitespace-nowrap">{notif.time}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {notif.message}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors"
          >
            Mark All as Read
          </button>
        </div>

      </div>

    </div>
  );
}
