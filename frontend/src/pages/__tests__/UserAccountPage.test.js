import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import UserAccountPage from '../UserAccountPage';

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

describe('UserAccountPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders login prompt when not authenticated', () => {
    useAuth.mockReturnValue({ user: null, logout: jest.fn() });
    useCart.mockReturnValue({ addToCart: jest.fn() });
    useWishlist.mockReturnValue({ wishlist: [], removeFromWishlist: jest.fn() });

    render(
      <MemoryRouter>
        <UserAccountPage />
      </MemoryRouter>
    );

    expect(screen.getByText('Please log in to view your account')).toBeInTheDocument();
    expect(screen.getByText('Login')).toBeInTheDocument();
  });

  it('renders account sections when authenticated', async () => {
    const mockUser = { id: 1, email: 'test@example.com', isAdmin: false };
    useAuth.mockReturnValue({ user: mockUser, logout: jest.fn() });
    useCart.mockReturnValue({ addToCart: jest.fn() });
    useWishlist.mockReturnValue({ 
      wishlist: [{ id: 1, title: 'Test Book', author: 'Author', price: 10, coverImage: 'test.jpg' }], 
      removeFromWishlist: jest.fn() 
    });

    // Mock fetch for orders
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve([])
    });

    render(
      <MemoryRouter>
        <UserAccountPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('My Account')).toBeInTheDocument();
    });

    expect(screen.getByText('Order History')).toBeInTheDocument();
    expect(screen.getByText('My Wishlist')).toBeInTheDocument();
    expect(screen.getByText('Test Book')).toBeInTheDocument();
  });
});
