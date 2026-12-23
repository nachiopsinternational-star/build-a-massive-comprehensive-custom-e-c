import React from 'react';
import { render, screen } from '@testing-library/react';
import CartPage from '../CartPage';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useEffect: (f) => f(),
}));

describe('CartPage', () => {
  it('renders the cart page', async () => {
    global.fetch = jest.fn(() => Promise.resolve({
      json: () => Promise.resolve([{ id: '1', title: 'Book 1', price: 10 }]),
    }));

    render(<CartPage />);
    expect(await screen.findByText('Shopping Cart')).toBeInTheDocument();
    expect(screen.getByText('Book 1 - $10')).toBeInTheDocument();
  });

  it('shows empty cart message', async () => {
    global.fetch = jest.fn(() => Promise.resolve({
      json: () => Promise.resolve([]),
    }));

    render(<CartPage />);
    expect(await screen.findByText('Your cart is empty.')).toBeInTheDocument();
  });
});