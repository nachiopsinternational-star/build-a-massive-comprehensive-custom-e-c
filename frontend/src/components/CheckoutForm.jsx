import React, { useState } from 'react';

const CheckoutForm = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, email, address, cardNumber, expiry, cvc });
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" />
      <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="Card Number" />
      <input type="text" value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="Expiry" />
      <input type="text" value={cvc} onChange={(e) => setCvc(e.target.value)} placeholder="CVC" />
      <button type="submit">Place Order</button>
    </form>
  );
};

export default CheckoutForm;