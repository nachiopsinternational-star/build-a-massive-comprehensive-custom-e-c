import React from 'react';

const BookFilter = ({ filters, onFilterChange }) => {
  return (
    <div className="book-filter">
      <select onChange={(e) => onFilterChange('genre', e.target.value)}>
        <option value="">All Genres</option>
        <option value="fiction">Fiction</option>
        <option value="non-fiction">Non-Fiction</option>
      </select>
      <input type="text" placeholder="Author" onChange={(e) => onFilterChange('author', e.target.value)} />
      <input type="number" placeholder="Min Price" onChange={(e) => onFilterChange('minPrice', e.target.value)} />
      <input type="number" placeholder="Max Price" onChange={(e) => onFilterChange('maxPrice', e.target.value)} />
      <input type="number" placeholder="Min Rating" onChange={(e) => onFilterChange('minRating', e.target.value)} />
    </div>
  );
};

export default BookFilter;