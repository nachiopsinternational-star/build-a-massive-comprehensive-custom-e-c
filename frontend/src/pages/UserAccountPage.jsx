import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Link } from 'react-router-dom';

const UserAccountPage = () => {
  const { user, logout } = useAuth();
  const { addToCart } = useCart();
  const { wishlist, removeFromWishlist } = useWishlist();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/orders', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (!response.ok) throw new Error('Failed to fetch orders');
        const data = await response.json();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user]);

  if (!user) {
    return (
      <div className="user-account">
        <h1>Please log in to view your account</h1>
        <Link to="/login">Login</Link>
      </div>
    );
  }

  return (
    <div className="user-account">
      <header className="account-header">
        <h1>My Account</h1>
        <button onClick={logout}>Logout</button>
      </header>

      <div className="account-sections">
        <section className="orders-section">
          <h2>Order History</h2>
          {loading ? (
            <p>Loading orders...</p>
          ) : error ? (
            <p className="error">{error}</p>
          ) : orders.length === 0 ? (
            <p>No orders yet.</p>
          ) : (
            <ul className="orders-list">
              {orders.map(order => (
                <li key={order.id} className="order-item">
                  <h3>Order #{order.id}</h3>
                  <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                  <p>Status: {order.status}</p>
                  <p>Total: ${order.total.toFixed(2)}</p>
                  <div className="order-items">
                    {order.items.map(item => (
                      <div key={item.id} className="order-item-detail">
                        <Link to={`/book/${item.bookId}`}>
                          {item.bookTitle}
                        </Link>
                        <span> x{item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="wishlist-section">
          <h2>My Wishlist</h2>
          {wishlist.length === 0 ? (
            <p>Your wishlist is empty.</p>
          ) : (
            <ul className="wishlist-list">
              {wishlist.map(book => (
                <li key={book.id} className="wishlist-item">
                  <Link to={`/book/${book.id}`}>
                    <img src={book.coverImage} alt={book.title} />
                    <h3>{book.title}</h3>
                    <p>by {book.author}</p>
                    <p>${book.price.toFixed(2)}</p>
                  </Link>
                  <div className="wishlist-actions">
                    <button onClick={() => addToCart(book)}>Add to Cart</button>
                    <button onClick={() => removeFromWishlist(book.id)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};

export default UserAccountPage;
