import React, { createContext, useContext, useState } from 'react';

const WishlistContext = createContext({ wishlist: [], addToWishlist: () => {}, removeFromWishlist: () => {} });

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('wishlist') || '[]'); } catch (_) { return []; }
  });

  const save = (next) => {
    setWishlist(next);
    try { localStorage.setItem('wishlist', JSON.stringify(next)); } catch (_) {}
  };

  const addToWishlist = (book) => {
    if (!book || !book.id || wishlist.some((item) => item.id === book.id)) return;
    save([...wishlist, book]);
  };

  const removeFromWishlist = (id) => save(wishlist.filter((item) => item.id !== id));

  return <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist }}>{children}</WishlistContext.Provider>;
};

export const useWishlist = () => useContext(WishlistContext);
export default WishlistContext;
