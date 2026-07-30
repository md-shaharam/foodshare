import React from 'react';
import { Clock, MapPin, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { MOCK_FOOD_LISTINGS } from '../../utils/mockData';

export default function MyClaimsPage() {
  const claimedList = [
    {
      ...MOCK_FOOD_LISTINGS[0],
      claimPin: 'FS-9842',
      status: 'Ready for Pickup',
      claimedAt: 'Today, 2:15 PM',
    },
    {
      ...MOCK_FOOD_LISTINGS[1],
      claimPin: 'FS-4109',
      status: 'Pickup Completed',
      claimedAt: 'Yesterday, 6:40 PM',
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          My Food Claims
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Present your verification security PIN at donor pickup locations.
        </p>
      </div>

      <div className="space-y-4">
        {claimedList.map((claim) => (
          <div
            key={claim.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center justify-between"
          >
            <div className="flex gap-4 items-center">
              <img
                src={claim.image}
                alt={claim.title}
                className="w-20 h-20 rounded-2xl object-cover"
              />
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="w-3 h-3" /> {claim.status}
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {claim.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Donor: <span className="font-semibold text-slate-700 dark:text-slate-300">{claim.donorName}</span> • {claim.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-4 md:pt-0 border-slate-100 dark:border-slate-800">
              <div className="text-left md:text-right">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Verification PIN
                </div>
                <div className="text-lg font-black tracking-widest text-emerald-600 dark:text-emerald-400">
                  {claim.claimPin}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
