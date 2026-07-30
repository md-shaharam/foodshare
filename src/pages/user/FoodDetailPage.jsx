import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Clock,
  CheckCircle2,
  Utensils,
  Star,
  ShieldCheck,
  ArrowLeft,
  Share2,
  Heart,
  AlertTriangle,
  Info,
  Calendar,
  Package,
  Sparkles,
  X,
} from 'lucide-react';
import { MOCK_FOOD_LISTINGS } from '../../utils/mockData';

export default function FoodDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find item by ID or default to first listing
  const item = MOCK_FOOD_LISTINGS.find((f) => f.id === id) || MOCK_FOOD_LISTINGS[0];

  const [isClaimed, setIsClaimed] = useState(item.status === 'Claimed');
  const [claimPin, setClaimPin] = useState(item.status === 'Claimed' ? 'FS-9842' : '');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [toast, setToast] = useState('');

  // Sample detailed ingredients & allergen data
  const ingredientsData = {
    'food-1': ['Organic Gala Apples', 'Valencia Oranges', 'Fresh Citrus Juices'],
    'food-2': ['Organic Wheat Flour', 'Natural Sourdough Starter', 'Filtered Water', 'Sea Salt', 'Dark Chocolate (for croissants)'],
    'food-3': ['Organic Chickpeas', 'Tahini Paste', 'Extra Virgin Olive Oil', 'Whole Wheat Pita', 'Fresh Cucumbers & Tomatoes', 'Middle Eastern Spices'],
    'food-4': ['Pasteurized Whole Milk', 'Live Cultured Yogurt', 'Fruit Extracts'],
    'food-5': ['Organic Chickpeas', 'San Marzano Tomato Paste', 'Italian Penne Pasta', 'Cold Pressed Olive Oil'],
  };

  const itemIngredients = ingredientsData[item.id] || [
    'Fresh local ingredients',
    'Prepared under food safety standards',
    'No artificial preservatives',
  ];

  const handleConfirmRequest = () => {
    const generatedPin = `FS-${Math.floor(1000 + Math.random() * 9000)}`;
    setIsClaimed(true);
    setClaimPin(generatedPin);
    setIsModalOpen(false);
    setToast(`Food claim confirmed! Your Security PIN is ${generatedPin}`);
    setTimeout(() => setToast(''), 5000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      
      {/* Toast Alert */}
      {toast && (
        <div className="fixed top-20 right-6 z-50 p-4 rounded-2xl bg-emerald-600 text-white shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span className="text-xs font-bold">{toast}</span>
          <button onClick={() => setToast('')} className="p-1 hover:bg-emerald-700 rounded-lg">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top Back & Action Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:border-emerald-500 flex items-center gap-2 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Listings
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSaved(!isSaved)}
            className={`p-2.5 rounded-xl border transition-colors ${
              isSaved
                ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 text-rose-500'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 hover:text-rose-500'
            }`}
            title="Save to favorites"
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500' : ''}`} />
          </button>
          <button
            onClick={() => alert('Listing URL copied to clipboard!')}
            className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-emerald-500 transition-colors"
            title="Share listing"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid: Left Image & Details / Right Request Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Image Gallery & Detailed Specs */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Image Container */}
          <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-lg group">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow">
              {item.category}
            </div>
            <div className="absolute top-4 right-4 bg-slate-900/85 backdrop-blur-md text-white text-xs font-bold px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>{item.distance}</span>
            </div>
          </div>

          {/* Food Title & Overview */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-wrap gap-2">
              {item.dietary.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-extrabold bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {item.title}
            </h1>

            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Ingredients & Allergen Information */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Utensils className="w-4 h-4 text-emerald-500" />
              <span>Ingredients & Allergen Info</span>
            </h3>

            <div className="flex flex-wrap gap-2">
              {itemIngredients.map((ing, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold"
                >
                  • {ing}
                </span>
              ))}
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Prepared in a facility following verified food safety guidelines.</span>
            </div>
          </div>

        </div>

        {/* Right Column: Donor Information & Request Box */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          
          {/* Donor Information Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Donor Details
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 text-white flex items-center justify-center text-xl font-black shadow-md">
                {item.donorName.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {item.donorName}
                  </h3>
                  <ShieldCheck className="w-4 h-4 text-emerald-500" title="Verified Donor" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {item.donorType} • Verified Community Donor
                </p>
                <div className="flex items-center gap-1 text-xs text-amber-500 font-bold mt-1">
                  <Star className="w-3.5 h-3.5 fill-amber-500" />
                  <span>{item.donorRating} Donor Rating</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{item.location}</span>
              </div>
            </div>
          </div>

          {/* Request & Pickup Window Specs */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-semibold">Available Quantity:</span>
                <span className="font-extrabold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-lg">
                  {item.quantity}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-semibold">Pickup Window:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {item.pickupTime}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-semibold">Expiry Guidance:</span>
                <span className="font-semibold text-rose-500">
                  {item.expiry}
                </span>
              </div>
            </div>

            {/* Request Button or Claimed Box */}
            {isClaimed ? (
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto" />
                <div className="text-xs font-bold text-emerald-800 dark:text-emerald-200">
                  You Have Claimed This Surplus Item!
                </div>
                <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider pt-1">
                  Verification Security PIN
                </div>
                <div className="text-2xl font-black text-emerald-700 dark:text-emerald-300 tracking-widest">
                  {claimPin}
                </div>
              </div>
            ) : (
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/25 hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <Utensils className="w-5 h-5" />
                <span>Request & Claim Surplus Food</span>
              </button>
            )}

            <div className="text-[11px] text-slate-400 text-center leading-relaxed">
              Claiming food is 100% free. Present your security PIN at pickup.
            </div>
          </div>

        </div>

      </div>

      {/* CONFIRMATION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-md p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                Confirm Surplus Request
              </span>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <p className="text-slate-600 dark:text-slate-300">
                You are about to reserve <span className="font-bold text-slate-900 dark:text-white">{item.title}</span> ({item.quantity}) from <span className="font-bold text-slate-900 dark:text-white">{item.donorName}</span>.
              </p>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-1">
                <div><strong>Pickup Window:</strong> {item.pickupTime}</div>
                <div><strong>Location:</strong> {item.location}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmRequest}
                className="py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-md"
              >
                Confirm Claim
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
