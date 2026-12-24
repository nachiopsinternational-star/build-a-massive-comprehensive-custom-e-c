import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext({ cart: [], addToCart: () => {}, removeFromCart: () => {} });

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart') || '[]'); } catch (_) { return []; }
  });

  const save = (next) => {
    setCart(next);
    try { localStorage.setItem('cart', JSON.stringify(next)); } catch (_) {}
  };

  const addToCart = (book, qty = 1) => {
    if (!book || !book.id) return;
    const existing = cart.find((item) => item.id === book.id);
    if (existing) {
      save(cart.map((item) => item.id === book.id ? { ...item, quantity: (item.quantity || 1) + qty } : item));
    } else {
      save([...cart, { ...book, quantity: qty }]);
    }
  };

  const removeFromCart = (id) => save(cart.filter((item) => item.id !== id));
  const clearCart = () => save([]);

  return <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
export default CartContext;
