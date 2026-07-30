import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';

// Explicit Role Layouts & Main Layout
import MainLayout from './layouts/MainLayout';
import UserLayout from './layouts/UserLayout';
import DonorLayout from './layouts/DonorLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';

// User / Recipient Role Pages
import UserDashboardPage from './pages/user/UserDashboardPage';
import BrowseFoodPage from './pages/user/BrowseFoodPage';
import FoodDetailPage from './pages/user/FoodDetailPage';
import MyClaimsPage from './pages/user/MyClaimsPage';
import UserProfilePage from './pages/user/UserProfilePage';

// Donor Role Pages
import AddFoodListingPage from './pages/donor/AddFoodListingPage';
import MyListingsPage from './pages/donor/MyListingsPage';
import DonorAnalyticsPage from './pages/donor/DonorAnalyticsPage';

// Admin Role Pages
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import ManageUsersPage from './pages/admin/ManageUsersPage';
import ManageListingsPage from './pages/admin/ManageListingsPage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Layout (Navbar + Content + Footer) */}
            <Route path="/" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            {/* UserLayout (Navbar + User Sidebar + Main Content + Footer) */}
            <Route path="/user" element={<UserLayout />}>
              <Route index element={<Navigate to="/user/dashboard" replace />} />
              <Route path="dashboard" element={<UserDashboardPage />} />
              <Route path="browse" element={<BrowseFoodPage />} />
              <Route path="food/:id" element={<FoodDetailPage />} />
              <Route path="claims" element={<MyClaimsPage />} />
              <Route path="profile" element={<UserProfilePage />} />
            </Route>

            {/* DonorLayout (Navbar + Donor Sidebar + Main Content + Footer) */}
            <Route path="/donor" element={<DonorLayout />}>
              <Route index element={<Navigate to="/donor/analytics" replace />} />
              <Route path="add" element={<AddFoodListingPage />} />
              <Route path="listings" element={<MyListingsPage />} />
              <Route path="analytics" element={<DonorAnalyticsPage />} />
            </Route>

            {/* AdminLayout (Navbar + Admin Sidebar + Main Content + Footer) */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboardPage />} />
              <Route path="users" element={<ManageUsersPage />} />
              <Route path="listings" element={<ManageListingsPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
