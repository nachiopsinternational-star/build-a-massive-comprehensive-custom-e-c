import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AdminDashboard from '../AdminDashboard';

// Mock contexts
jest.mock('../../context/AuthContext', () => ({
  useAuth: jest.fn()
}));

import { useAuth } from '../../context/AuthContext';

describe('AdminDashboard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders access denied for non-admin users', () => {
    useAuth.mockReturnValue({ user: { id: 1, email: 'test@example.com', isAdmin: false } });

    render(
      <MemoryRouter>
        <AdminDashboard />
      </MemoryRouter>
    );

    expect(screen.getByText('Access Denied')).toBeInTheDocument();
    expect(screen.getByText('You must be an administrator to view this page.')).toBeInTheDocument();
  });

  it('renders dashboard for admin users', async () => {
    const mockAdmin = { id: 1, email: 'admin@example.com', isAdmin: true };
    useAuth.mockReturnValue({ user: mockAdmin });

    // Mock fetch for books and orders
    global.fetch = jest.fn().mockImplementation((url) => {
      if (url.includes('/api/admin/books')) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve([
            { id: 1, title: 'Book 1', author: 'Author 1', price: 10, stock: 5, genre: 'Fiction' }
          ])
        });
      } else if (url.includes('/api/admin/orders')) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve([
            { id: 1, customerName: 'Customer', createdAt: new Date(), total: 20, status: 'pending' }
          ])
        });
      }
      return Promise.resolve({ ok: true, json: () => Promise.resolve([]) });
    });

    render(
      <MemoryRouter>
        <AdminDashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Admin Dashboard')).toBeInTheDocument();
    });

    expect(screen.getByText('Inventory Management')).toBeInTheDocument();
    expect(screen.getByText('Order Management')).toBeInTheDocument();
    expect(screen.getByText('Book 1')).toBeInTheDocument();
    expect(screen.getByText('Customer')).toBeInTheDocument();
  });
});
