import React from 'react';
import { render, screen } from '@testing-library/react';
import Wishlist from '../Wishlist';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useEffect: (f) => f(),
}));

describe('Wishlist', () => {
  it('renders the wishlist', async () => {
    global.fetch = jest.fn(() => Promise.resolve({
      json: () => Promise.resolve([{ id: '1', title: 'Book 1' }]),
    }));

    render(<Wishlist />);
    expect(await screen.findByText('Wishlist')).toBeInTheDocument();
    expect(screen.getByText('Book 1')).toBeInTheDocument();
  });

  it('shows empty wishlist message', async () => {
    global.fetch = jest.fn(() => Promise.resolve({
      json: () => Promise.resolve([]),
    }));

    render(<Wishlist />);
    expect(await screen.findByText('Your wishlist is empty.')).toBeInTheDocument();
  });
});