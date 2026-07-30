import { MOCK_FOOD_LISTINGS } from '../utils/mockData';

export const foodService = {
  async getListings(category = 'all') {
    if (category === 'all') return MOCK_FOOD_LISTINGS;
    return MOCK_FOOD_LISTINGS.filter((item) => item.category === category);
  },

  async getListingById(id) {
    return MOCK_FOOD_LISTINGS.find((item) => item.id === id);
  },

  async claimListing(id) {
    const listing = MOCK_FOOD_LISTINGS.find((item) => item.id === id);
    if (listing) {
      listing.status = 'Claimed';
    }
    return listing;
  },
};
