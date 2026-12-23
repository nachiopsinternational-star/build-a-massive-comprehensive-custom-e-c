import React, { useEffect, useState } from 'react';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    // Fetch cart items from backend
    const fetchCart = async () => {
      const response = await fetch('/api/cart');
      const data = await response.json();
      setCartItems(data);
    };
    fetchCart();
  }, []);

  return (
    <div>
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {cartItems.map((item) => (
            <li key={item.id}>{item.title} - ${item.price}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CartPage;