export const authService = {
  async login(email, password) {
    return {
      id: 'usr-1',
      email,
      name: 'Sarah Jenkins',
      role: 'user',
    };
  },

  async register(data) {
    return {
      id: `usr-${Date.now()}`,
      ...data,
    };
  },
};
