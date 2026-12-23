import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [featuredBooks, setFeaturedBooks] = useState([]);

  useEffect(() => {
    // Mock data for featured books
    const mockBooks = [
      { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 12.99, image: '/images/gatsby.jpg' },
      { id: 2, title: '1984', author: 'George Orwell', price: 10.99, image: '/images/1984.jpg' },
      { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 14.99, image: '/images/mockingbird.jpg' },
      { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', price: 9.99, image: '/images/pride.jpg' }
    ];
    setFeaturedBooks(mockBooks);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // In a real app, this would navigate to a search results page
      console.log(`Searching for: ${searchTerm}`);
    }
  };

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to Our Bookstore</h1>
        <p>Discover your next favorite read</p>
        <form onSubmit={handleSearch} className="search-bar">
          <input
            type="text"
            placeholder="Search for books, authors, genres..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </section>

      <section className="featured-books">
        <h2>Featured Books</h2>
        <div className="book-grid">
          {featuredBooks.map((book) => (
            <Link to={`/book/${book.id}`} key={book.id} className="book-card">
              <img src={book.image} alt={book.title} />
              <h3>{book.title}</h3>
              <p>by {book.author}</p>
              <span className="price">${book.price.toFixed(2)}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
