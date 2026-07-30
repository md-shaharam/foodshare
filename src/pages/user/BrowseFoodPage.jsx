import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Filter,
  MapPin,
  Clock,
  CheckCircle2,
  Utensils,
  X,
  Sparkles,
  SlidersHorizontal,
  ShieldCheck,
  Star,
  Check,
  ChevronDown,
  Info,
} from 'lucide-react';
import { MOCK_FOOD_LISTINGS, MOCK_CATEGORIES } from '../../utils/mockData';

export default function BrowseFoodPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDietary, setSelectedDietary] = useState([]);
  const [maxDistance, setMaxDistance] = useState('all'); // 'all', '1', '3', '5'
  
  // Claim modal state
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [claimedItems, setClaimedItems] = useState({});
  const [claimedPins, setClaimedPins] = useState({});
  const [toastMessage, setToastMessage] = useState('');

  const dietaryOptions = ['Vegan', 'Vegetarian', 'Gluten-Free', 'Organic', 'Nut-Free'];

  const toggleDietary = (tag) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleRequestSubmit = (item) => {
    const generatedPin = `FS-${Math.floor(1000 + Math.random() * 9000)}`;
    setClaimedItems((prev) => ({ ...prev, [item.id]: true }));
    setClaimedPins((prev) => ({ ...prev, [item.id]: generatedPin }));
    setActiveModalItem(null);

    setToastMessage(`Success! Requested "${item.title}". Your PIN is ${generatedPin}`);
    setTimeout(() => setToastMessage(''), 5000);
  };

  // Filtering Logic
  const filteredListings = MOCK_FOOD_LISTINGS.filter((item) => {
    // Search matching
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.donorName.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase());

    // Category matching
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;

    // Dietary tags matching (must match all selected dietary tags)
    const matchesDietary =
      selectedDietary.length === 0 ||
      selectedDietary.every((tag) => item.dietary.includes(tag));

    // Distance matching
    let matchesDistance = true;
    const distNum = parseFloat(item.distance);
    if (maxDistance === '1') matchesDistance = distNum <= 1.0;
    else if (maxDistance === '3') matchesDistance = distNum <= 3.0;
    else if (maxDistance === '5') matchesDistance = distNum <= 5.0;

    return matchesSearch && matchesCategory && matchesDietary && matchesDistance;
  });

  return (
    <div className="space-y-8 pb-16">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 p-4 rounded-2xl bg-emerald-600 text-white shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span className="text-xs font-bold">{toastMessage}</span>
          <button onClick={() => setToastMessage('')} className="p-1 hover:bg-emerald-700 rounded-lg">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-2 max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Surplus Food Marketplace
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Explore & Request Surplus Food Nearby
          </h1>
          <p className="text-emerald-100 text-sm">
            Discover freshly prepared meals, artisan bakery items, organic produce, and pantry staples donated by local stores and neighbors.
          </p>
        </div>
      </div>

      {/* Search & Filter Controls Panel */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
        
        {/* Top Row: Search Input & Distance Selector */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search sourdough, organic apples, bistro meals..."
              className="w-full pl-10 pr-10 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-colors"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Distance Filter Selector */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-500" /> Radius:
            </span>
            <select
              value={maxDistance}
              onChange={(e) => setMaxDistance(e.target.value)}
              className="px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:border-emerald-500"
            >
              <option value="all">Any Distance</option>
              <option value="1">Within 1 mile</option>
              <option value="3">Within 3 miles</option>
              <option value="5">Within 5 miles</option>
            </select>
          </div>

        </div>

        {/* Category Filter Pills */}
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Filter by Category
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {MOCK_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-750'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Dietary Filter Tags */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1 mr-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-500" /> Dietary Preferences:
          </span>
          {dietaryOptions.map((tag) => {
            const isSelected = selectedDietary.includes(tag);
            return (
              <button
                key={tag}
                onClick={() => toggleDietary(tag)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {isSelected ? `✓ ${tag}` : tag}
              </button>
            );
          })}
          {selectedDietary.length > 0 && (
            <button
              onClick={() => setSelectedDietary([])}
              className="text-xs font-bold text-rose-500 hover:underline ml-2"
            >
              Clear filters
            </button>
          )}
        </div>

      </div>

      {/* Food Listings Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Available Surplus Food ({filteredListings.length})
          </h2>
          <span className="text-xs text-slate-500">Updated in real-time</span>
        </div>

        {filteredListings.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <Utensils className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
              No Surplus Food Found
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your search keywords, radius, or dietary filters.
            </p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedCategory('all');
                setSelectedDietary([]);
                setMaxDistance('all');
              }}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((item) => {
              const isClaimed = claimedItems[item.id] || item.status === 'Claimed';
              const pin = claimedPins[item.id];

              return (
                <div
                  key={item.id}
                  className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Card Header & Image – clicking opens the detail page */}
                    <Link to={`/user/food/${item.id}`} className="relative block h-52 overflow-hidden group/img">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Category Badge */}
                      <div className="absolute top-3 left-3 bg-emerald-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                        {item.category}
                      </div>
                      {/* Distance Badge */}
                      <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow">
                        <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{item.distance}</span>
                      </div>
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-slate-900/0 group-hover/img:bg-slate-900/20 transition-colors duration-300 flex items-center justify-center">
                        <span className="opacity-0 group-hover/img:opacity-100 transition-opacity bg-white/90 dark:bg-slate-900/90 text-emerald-700 dark:text-emerald-400 text-xs font-extrabold px-4 py-2 rounded-full shadow-lg">
                          View Details →
                        </span>
                      </div>
                    </Link>

                    {/* Card Body */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                          {item.donorName} ({item.donorType})
                        </span>
                        <span className="flex items-center gap-1 text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-500" /> {item.donorRating}
                        </span>
                      </div>

                      <Link
                        to={`/user/food/${item.id}`}
                        className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                      >
                        {item.title}
                      </Link>

                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Pickup Window */}
                      <div className="p-3 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 font-medium">
                          <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span>{item.pickupTime}</span>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">
                          {item.quantity}
                        </span>
                      </div>

                      {/* Dietary Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.dietary.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                    {isClaimed ? (
                      <div className="w-full p-2.5 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 text-xs font-extrabold flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Claimed Successfully
                        </span>
                        <span className="text-emerald-700 dark:text-emerald-300 tracking-widest font-black">
                          {pin || 'FS-9842'}
                        </span>
                      </div>
                    ) : (
                      <div className="flex gap-2 w-full">
                        <Link
                          to={`/user/food/${item.id}`}
                          className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs transition-colors shrink-0"
                        >
                          Details
                        </Link>
                        <button
                          onClick={() => setActiveModalItem(item)}
                          className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 hover:shadow-lg transition-all flex items-center justify-center gap-2"
                        >
                          <Utensils className="w-4 h-4" />
                          <span>Request</span>
                        </button>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* REQUEST CLAIM CONFIRMATION MODAL */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-md p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5 animate-in fade-in zoom-in duration-200">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm">
                <ShieldCheck className="w-5 h-5" />
                <span>Confirm Food Claim Request</span>
              </div>
              <button
                onClick={() => setActiveModalItem(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex gap-4 items-center">
              <img
                src={activeModalItem.image}
                alt={activeModalItem.title}
                className="w-16 h-16 rounded-2xl object-cover"
              />
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {activeModalItem.title}
                </h4>
                <p className="text-xs text-slate-500">
                  Donor: {activeModalItem.donorName} ({activeModalItem.distance})
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Pickup Window:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {activeModalItem.pickupTime}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Pickup Location:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {activeModalItem.location}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Quantity:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {activeModalItem.quantity}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-[11px] flex items-center gap-2">
              <Info className="w-4 h-4 shrink-0 text-amber-500" />
              <span>A unique 4-digit Security PIN will be issued upon request confirmation.</span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => setActiveModalItem(null)}
                className="py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={() => handleRequestSubmit(activeModalItem)}
                className="py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20"
              >
                Confirm Request
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
