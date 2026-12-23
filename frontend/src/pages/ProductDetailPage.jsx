import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await fetch(`/api/books/${id}`);
        if (!res.ok) throw new Error('Book not found');
        const data = await res.json();
        setBook(data.book);
        setReviews(data.reviews || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/books/${id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newReview),
      });
      if (!res.ok) throw new Error('Failed to submit review');
      const data = await res.json();
      setReviews([...reviews, data.review]);
      setNewReview({ rating: 5, comment: '' });
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAddToCart = () => {
    if (book && book.stock > 0) {
      addToCart(book);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!book) return <div>Book not found</div>;

  return (
    <div className="product-detail">
      <div className="product-info">
        <h1>{book.title}</h1>
        <p className="author">by {book.author}</p>
        <p className="price">${book.price.toFixed(2)}</p>
        <p className="stock">
          {book.stock > 0 ? `In Stock: ${book.stock}` : 'Out of Stock'}
        </p>
        <p className="description">{book.description}</p>
        <button 
          onClick={handleAddToCart} 
          disabled={book.stock === 0}
          className="add-to-cart-btn"
        >
          Add to Cart
        </button>
      </div>
      
      <div className="reviews-section">
        <h2>Customer Reviews</h2>
        <div className="reviews-list">
          {reviews.map((review) => (
            <div key={review.id} className="review-item">
              <div className="rating">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</div>
              <p>{review.comment}</p>
            </div>
          ))}
        </div>
        
        <form onSubmit={handleReviewSubmit} className="review-form">
          <h3>Write a Review</h3>
          <div className="rating-input">
            <label>Rating:</label>
            <select 
              value={newReview.rating} 
              onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value) })}
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>{r} star{r > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
          <textarea
            placeholder="Your review..."
            value={newReview.comment}
            onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
            required
          />
          <button type="submit">Submit Review</button>
        </form>
      </div>
    </div>
  );
};

export default ProductDetailPage;
