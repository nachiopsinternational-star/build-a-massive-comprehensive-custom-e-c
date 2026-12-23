import React from 'react';

const WishlistItem = ({ item, onRemove }) => {
  return (
    <div className="wishlist-item">
      <img src={item.book.imageUrl} alt={item.book.title} />
      <h3>{item.book.title}</h3>
      <p>{item.book.author}</p>
      <p>${item.book.price}</p>
      <button onClick={() => onRemove(item.id)}>Remove</button>
    </div>
  );
};

export default WishlistItem;