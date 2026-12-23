import React from 'react';

const BookFilter = ({ onFilterChange }) => {
  const handleChange = (e) => {
    onFilterChange(e.target.name, e.target.value);
  };

  return (
    <div className="book-filter">
      <input type="text" name="genre" placeholder="Genre" onChange={handleChange} />
      <input type="text" name="author" placeholder="Author" onChange={handleChange} />
      <input type="number" name="minPrice" placeholder="Min Price" onChange={handleChange} />
      <input type="number" name="maxPrice" placeholder="Max Price" onChange={handleChange} />
      <input type="number" name="minRating" placeholder="Min Rating" onChange={handleChange} />
    </div>
  );
};

export default BookFilter;