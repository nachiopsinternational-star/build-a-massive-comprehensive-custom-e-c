import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AddToCartButton from '../AddToCartButton';

describe('AddToCartButton', () => {
  it('renders the add to cart button', () => {
    render(<AddToCartButton bookId="1" />);
    expect(screen.getByText('Add to Cart')).toBeInTheDocument();
  });

  it('adds item to cart', async () => {
    global.fetch = jest.fn(() => Promise.resolve({
      json: () => Promise.resolve({ success: true }),
    }));

    render(<AddToCartButton bookId="1" />);
    fireEvent.click(screen.getByText('Add to Cart'));
    expect(await screen.findByText('Add to Cart')).toBeInTheDocument();
  });
});