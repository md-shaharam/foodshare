export const MOCK_CATEGORIES = [
  { id: 'all', name: 'All Surplus', icon: 'Utensils' },
  { id: 'produce', name: 'Fresh Produce', icon: 'Apple' },
  { id: 'bakery', name: 'Bakery & Bread', icon: 'Croissant' },
  { id: 'prepared', name: 'Cooked Meals', icon: 'Soup' },
  { id: 'pantry', name: 'Pantry Staples', icon: 'Package' },
  { id: 'dairy', name: 'Dairy & Eggs', icon: 'Egg' },
];

export const MOCK_FOOD_LISTINGS = [
  {
    id: 'food-1',
    title: 'Organic Apples & Citrus Basket',
    category: 'produce',
    donorName: 'Harvest Hill Farm',
    donorType: 'Local Business',
    donorRating: 4.9,
    distance: '0.8 miles away',
    pickupTime: 'Today, 4:00 PM - 7:00 PM',
    quantity: '5 kg (approx 15 items)',
    expiry: 'Expires in 2 days',
    image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&q=80&w=800',
    description: 'Surplus organic Gala apples and Valencia oranges from today\'s fresh farm shipment. Great condition, crisp and juicy!',
    dietary: ['Organic', 'Vegan', 'Gluten-Free'],
    status: 'Available',
    location: '142 Elm Street, Downtown',
  },
  {
    id: 'food-2',
    title: 'Artisan Sourdough Breads & Pastries',
    category: 'bakery',
    donorName: 'Golden Crust Bakery',
    donorType: 'Bakery',
    donorRating: 4.8,
    distance: '1.2 miles away',
    pickupTime: 'Today before 8:00 PM',
    quantity: '8 Loaves + 6 Croissants',
    expiry: 'Best consumed within 24h',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    description: 'Freshly baked sourdough and chocolate croissants baked this morning. Packaged cleanly and ready for pick up.',
    dietary: ['Vegetarian'],
    status: 'Available',
    location: '88 Bakery Lane, Northside',
  },
  {
    id: 'food-3',
    title: 'Catered Mediterranean Veggie Trays',
    category: 'prepared',
    donorName: 'Olive Tree Bistro',
    donorType: 'Restaurant',
    donorRating: 5.0,
    distance: '0.4 miles away',
    pickupTime: 'Today, 6:00 PM - 7:30 PM',
    quantity: '10 Portions',
    expiry: 'Expires tonight',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800',
    description: 'Untouched surplus catering portions from a lunch corporate event. Includes falafel, hummus, pita bread, and grilled vegetable bowls.',
    dietary: ['Vegetarian', 'Nut-Free'],
    status: 'Available',
    location: '55 Corporate Plaza',
  },
  {
    id: 'food-4',
    title: 'Whole Milk & Greek Yogurt Crates',
    category: 'dairy',
    donorName: 'Valley Fresh Market',
    donorType: 'Supermarket',
    donorRating: 4.7,
    distance: '2.1 miles away',
    pickupTime: 'Tomorrow, 9:00 AM - 12:00 PM',
    quantity: '12 cartons milk, 20 yogurts',
    expiry: 'Expires in 4 days',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=800',
    description: 'Refrigerated dairy stock near sell-by date but perfectly sealed and fresh. Stored in climate-controlled coolers.',
    dietary: ['Vegetarian'],
    status: 'Available',
    location: '300 River Road',
  },
  {
    id: 'food-5',
    title: 'Assorted Canned Goods & Pasta Staples',
    category: 'pantry',
    donorName: 'Neighborly Sharing Co.',
    donorType: 'Individual Donor',
    donorRating: 4.9,
    distance: '1.5 miles away',
    pickupTime: 'Flexible pickup',
    quantity: '15 items box',
    expiry: 'Expires in 6 months',
    image: 'https://images.unsplash.com/photo-1584263347416-85a696b4eda7?auto=format&fit=crop&q=80&w=800',
    description: 'Moving out sale leftover pantry staples: organic chickpea cans, tomato paste, penne pasta, and olive oil.',
    dietary: ['Vegan', 'Gluten-Free Available'],
    status: 'Claimed',
    location: '77 Maple Avenue',
  },
];

export const MOCK_IMPACT_STATS = [
  { label: 'Meals Saved', value: '48,500+', icon: 'UtensilsCrossed', change: '+18% this month' },
  { label: 'Food Waste Reduced', value: '24.2 Tons', icon: 'Scale', change: 'CO2 Offset: 62 Tons' },
  { label: 'Active Community Donors', value: '1,850+', icon: 'HeartHandshake', change: 'Local businesses & neighbors' },
  { label: 'Hunger Reduced Impact', value: '98.4%', icon: 'Smile', change: 'Direct community relief' },
];

export const MOCK_HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Snap & Post Surplus Food',
    description: 'Donors, restaurants, and grocery stores upload surplus food items in seconds with pickup windows and dietary tags.',
    icon: 'Camera',
  },
  {
    step: '02',
    title: 'Discover & Claim Locally',
    description: 'Community members browse real-time nearby food listings on a map, filter by preference, and reserve with one click.',
    icon: 'MapPin',
  },
  {
    step: '03',
    title: 'Convenient Pickup',
    description: 'Coordinate smooth, safe pickup directly from the donor location using verified security pins.',
    icon: 'ShoppingBag',
  },
  {
    step: '04',
    title: 'Track Eco-Impact',
    description: 'Watch your personal and community carbon footprint shrink as you rescue perfectly good food from landfills.',
    icon: 'Leaf',
  },
];

export const MOCK_TESTIMONIALS = [
  {
    name: 'Elena Rostova',
    role: 'Local Bakery Owner',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    quote: 'FoodShare transformed our nightly bakery operations. Instead of discarding unsold sourdough, we connect with appreciative neighbors every single evening.',
    rating: 5,
  },
  {
    name: 'Marcus Vance',
    role: 'Community Recipient',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    quote: 'As a university student on a tight budget, FoodShare has been a lifesaver. I get fresh organic produce right down the street while helping the environment.',
    rating: 5,
  },
  {
    name: 'David Chen',
    role: 'Food Bank Director',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    quote: 'The real-time notification system helps us coordinate hyper-local surplus distribution faster than ever before. Outstanding platform design!',
    rating: 5,
  },
];

export const MOCK_FAQS = [
  {
    question: 'Is FoodShare completely free to use?',
    answer: 'Yes! FoodShare is a 100% non-profit community platform. Sharing and claiming food is free for all community members, donors, and recipient organizations.',
  },
  {
    question: 'How do you ensure food safety and quality?',
    answer: 'Donors must adhere to standard food hygiene guidelines. Prepared meals require temperature controls, packaging timestamps, and clear allergy disclosures.',
  },
  {
    question: 'Who can become a food donor on FoodShare?',
    answer: 'Anyone! Local residents with home gardens or extra pantry items, local bakeries, grocery stores, wedding caterers, and corporate cafeterias can sign up as donors.',
  },
  {
    question: 'How does food pickup work?',
    answer: 'When you claim a listing, you receive a verification code and pickup window. Simply present your code to the donor at the designated location.',
  },
  {
    question: 'Can non-profits and food banks register as partners?',
    answer: 'Absoluty! We offer specialized Organization profiles for food pantries and shelters to receive bulk donations from corporate partners.',
  },
];

export const MOCK_ADMIN_USERS = [
  { id: 1, name: 'Green Grocery Market', role: 'donor', status: 'Active', listingsCount: 42, joined: 'Jan 2026' },
  { id: 2, name: 'Sarah Jenkins', role: 'user', status: 'Active', claimsCount: 18, joined: 'Feb 2026' },
  { id: 3, name: 'Bistro Mediterranean', role: 'donor', status: 'Active', listingsCount: 29, joined: 'Mar 2026' },
  { id: 4, name: 'Alex Rivera', role: 'user', status: 'Pending Verification', claimsCount: 2, joined: 'Jul 2026' },
  { id: 5, name: 'Downtown Food Pantry', role: 'donor', status: 'Verified Non-Profit', listingsCount: 104, joined: 'Dec 2025' },
];
