import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HomePage from '../HomePage';

test('renders HomePage with featured books and search bar', () => {
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>
  );

  expect(screen.getByText('Welcome to Our Bookstore')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('Search for books, authors, genres...')).toBeInTheDocument();
  expect(screen.getByText('Featured Books')).toBeInTheDocument();
  
  // Check that at least one book is rendered
  const bookCards = screen.getAllByRole('link');
  expect(bookCards.length).toBeGreaterThan(0);
});
