import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ProductDetailPage from '../ProductDetailPage';

// Mock useParams
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useParams: () => ({ id: '123' }),
}));

// Mock CartContext
jest.mock('../../context/CartContext', () => ({
  useCart: () => ({
    addToCart: jest.fn(),
  }),
}));

// Mock fetch
const mockFetch = jest.fn();
global.fetch = mockFetch;

describe('ProductDetailPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders book details correctly', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        book: {
          id: '123',
          title: 'Test Book',
          author: 'Test Author',
          price: 19.99,
          stock: 10,
          description: 'A great book',
        },
        reviews: [],
      }),
    });

    render(<ProductDetailPage />);

    await waitFor(() => {
      expect(screen.getByText('Test Book')).toBeInTheDocument();
      expect(screen.getByText('by Test Author')).toBeInTheDocument();
      expect(screen.getByText('$19.99')).toBeInTheDocument();
      expect(screen.getByText('In Stock: 10')).toBeInTheDocument();
    });
  });

  it('submits a review successfully', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        book: {
          id: '123',
          title: 'Test Book',
          author: 'Test Author',
          price: 19.99,
          stock: 10,
          description: 'A great book',
        },
        reviews: [],
      }),
    });

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        review: {
          id: 'rev1',
          rating: 4,
          comment: 'Good book',
        },
      }),
    });

    render(<ProductDetailPage />);

    await waitFor(() => {
      expect(screen.getByText('Test Book')).toBeInTheDocument();
    });

    // Change rating
    const ratingSelect = screen.getByRole('combobox');
    fireEvent.change(ratingSelect, { target: { value: '4' } });

    // Enter comment
    const textarea = screen.getByPlaceholderText('Your review...');
    fireEvent.change(textarea, { target: { value: 'Good book' } });

    // Submit form
    const submitBtn = screen.getByText('Submit Review');
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledWith(
        '/api/books/123/reviews',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify({ rating: 4, comment: 'Good book' }),
        })
      );
      expect(screen.getByText('Good book')).toBeInTheDocument();
    });
  });

  it('disables Add to Cart when out of stock', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        book: {
          id: '123',
          title: 'Test Book',
          author: 'Test Author',
          price: 19.99,
          stock: 0,
          description: 'A great book',
        },
        reviews: [],
      }),
    });

    render(<ProductDetailPage />);

    await waitFor(() => {
      expect(screen.getByText('Out of Stock')).toBeInTheDocument();
      expect(screen.getByText('Add to Cart')).toBeDisabled();
    });
  });
});
