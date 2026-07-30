import { MOCK_ADMIN_USERS } from '../utils/mockData';

export const adminService = {
  async getUsers() {
    return MOCK_ADMIN_USERS;
  },

  async toggleUserStatus(id) {
    const user = MOCK_ADMIN_USERS.find((u) => u.id === id);
    if (user) {
      user.status = user.status === 'Active' ? 'Suspended' : 'Active';
    }
    return user;
  },
};
