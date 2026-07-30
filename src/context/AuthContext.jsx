import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: 'Sarah Jenkins',
    email: 'sarah.j@foodshare.org',
    role: 'user', // 'user', 'donor', 'admin'
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    impactScore: 142,
    mealsShared: 28,
  });

  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const login = (role = 'user') => {
    setIsLoggedIn(true);
    setUser((prev) => ({ ...prev, role }));
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  const switchRole = (newRole) => {
    setUser((prev) => ({
      ...prev,
      role: newRole,
      name: newRole === 'donor' ? 'Green Grocery Market' : newRole === 'admin' ? 'System Administrator' : 'Sarah Jenkins'
    }));
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
