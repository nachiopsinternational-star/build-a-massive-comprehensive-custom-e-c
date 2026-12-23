import React, { useEffect, useState } from 'react';

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    // Fetch wishlist items from backend
    const fetchWishlist = async () => {
      const response = await fetch('/api/wishlist');
      const data = await response.json();
      setWishlistItems(data);
    };
    fetchWishlist();
  }, []);

  return (
    <div>
      <h2>Wishlist</h2>
      {wishlistItems.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <ul>
          {wishlistItems.map((item) => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Wishlist;