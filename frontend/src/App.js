import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import UserAccountPage from './pages/UserAccountPage';
import AdminDashboard from './pages/AdminDashboard';
import Wishlist from './pages/Wishlist';
import ReviewForm from './pages/ReviewForm';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

const App = () => (
  <AuthProvider>
    <CartProvider>
      <WishlistProvider>
        <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/catalog" element={<CatalogPage />} />
      <Route path="/product/:id" element={<ProductDetailPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/account" element={<UserAccountPage />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/review" element={<ReviewForm />} />
    </Routes>
        </BrowserRouter>
      </WishlistProvider>
    </CartProvider>
  </AuthProvider>
);

export default App;
