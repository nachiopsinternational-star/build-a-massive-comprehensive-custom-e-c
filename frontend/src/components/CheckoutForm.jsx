import React, { useState } from 'react';

const CheckoutForm = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, email, address });
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
      <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" required></textarea>
      <button type="submit">Place Order</button>
    </form>
  );
};

export default CheckoutForm;