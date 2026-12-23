import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import UserAccountPage from '../UserAccountPage';
import AdminDashboard from '../AdminDashboard';

// Mock contexts
jest.mock('../../context/AuthContext', () => ({
  useAuth: jest.fn()
}));

jest.mock('../../context/CartContext', () => ({
  useCart: jest.fn()
}));

jest.mock('../../context/WishlistContext', () => ({
  useWishlist: jest.fn()
}));

import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

describe('Protected Routes Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('redirects unauthenticated users from UserAccountPage', () => {
    useAuth.mockReturnValue({ user: null, logout: jest.fn() });
    useCart.mockReturnValue({ addToCart: jest.fn() });
    useWishlist.mockReturnValue({ wishlist: [], removeFromWishlist: jest.fn() });

    render(
      <MemoryRouter initialEntries={['/account']}>
        <Routes>
          <Route path="/account" element={<UserAccountPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Please log in to view your account')).toBeInTheDocument();
  });

  it('redirects non-admin users from AdminDashboard', () => {
    useAuth.mockReturnValue({ user: { id: 1, email: 'user@example.com', isAdmin: false }, logout: jest.fn() });
    useCart.mockReturnValue({ addToCart: jest.fn() });
    useWishlist.mockReturnValue({ wishlist: [], removeFromWishlist: jest.fn() });

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Access Denied')).toBeInTheDocument();
  });

  it('allows admin users to access AdminDashboard', async () => {
    useAuth.mockReturnValue({ user: { id: 1, email: 'admin@example.com', isAdmin: true }, logout: jest.fn() });
    useCart.mockReturnValue({ addToCart: jest.fn() });
    useWishlist.mockReturnValue({ wishlist: [], removeFromWishlist: jest.fn() });

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve([])
    });

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Admin Dashboard')).toBeInTheDocument();
  });
});
