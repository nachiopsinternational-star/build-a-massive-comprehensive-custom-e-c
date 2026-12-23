import React from 'react';

const CartItem = ({ item, onRemove }) => {
  return (
    <div className="cart-item">
      <img src={item.book.imageUrl} alt={item.book.title} />
      <h3>{item.book.title}</h3>
      <p>{item.book.author}</p>
      <p>${item.book.price}</p>
      <p>Quantity: {item.quantity}</p>
      <button onClick={() => onRemove(item.id)}>Remove</button>
    </div>
  );
};

export default CartItem;