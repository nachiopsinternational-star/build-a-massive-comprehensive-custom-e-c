import React from 'react';

const AddToCartButton = ({ bookId }) => {
  const handleAddToCart = async () => {
    // Add item to cart
    const response = await fetch('/api/cart', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ bookId }),
    });
    const data = await response.json();
    console.log('Added to cart:', data);
  };

  return (
    <button onClick={handleAddToCart}>Add to Cart</button>
  );
};

export default AddToCartButton;