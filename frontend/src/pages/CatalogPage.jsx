import React, { useState, useEffect } from 'react';

const CatalogPage = () => {
  const [books, setBooks] = useState([]);
  const [filters, setFilters] = useState({
    genre: '',
    author: '',
    minPrice: '',
    maxPrice: '',
    minRating: '',
  });
  const [sort, setSort] = useState('relevance');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.genre) params.append('genre', filters.genre);
    if (filters.author) params.append('author', filters.author);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    if (filters.minRating) params.append('minRating', filters.minRating);
    if (sort !== 'relevance') params.append('sort', sort);
    fetch(`/api/books?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        setBooks(Array.isArray(data) ? data : (data.books || []));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load books');
        setLoading(false);
      });
  }, [filters, sort]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSortChange = (e) => {
    setSort(e.target.value);
  };

  if (loading) return <div>Loading books...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="catalog-page">
      <h1>Book Catalog</h1>
      <div className="catalog-filters">
        <input type="text" name="genre" placeholder="Genre" value={filters.genre} onChange={handleFilterChange} />
        <input type="text" name="author" placeholder="Author" value={filters.author} onChange={handleFilterChange} />
        <input type="number" name="minPrice" placeholder="Min Price" value={filters.minPrice} onChange={handleFilterChange} />
        <input type="number" name="maxPrice" placeholder="Max Price" value={filters.maxPrice} onChange={handleFilterChange} />
        <input type="number" name="minRating" placeholder="Min Rating" value={filters.minRating} onChange={handleFilterChange} />
        <select name="sort" value={sort} onChange={handleSortChange}>
          <option value="relevance">Sort: Relevance</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="title">Title A-Z</option>
        </select>
      </div>
      <div className="book-list">
        {books.map((book) => (
          <div key={book.id} className="book-item">
            <h3>{book.title}</h3>
            <p>by {book.author}</p>
            <p>Price: ${book.price}</p>
            <p>Rating: {book.rating}</p>
            <p>Genre: {book.genre}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CatalogPage;
