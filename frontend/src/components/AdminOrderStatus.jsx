import React, { useState } from 'react';

const AdminOrderStatus = ({ order, onStatusChange }) => {
  const [status, setStatus] = useState(order.status);

  const handleSubmit = (e) => {
    e.preventDefault();
    onStatusChange(order.id, status);
  };

  return (
    <form onSubmit={handleSubmit} className="admin-order-status">
      <p>Order ID: {order.id}</p>
      <p>Customer: {order.customerName}</p>
      <p>Total: ${order.total}</p>
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="pending">Pending</option>
        <option value="processing">Processing</option>
        <option value="shipped">Shipped</option>
        <option value="delivered">Delivered</option>
      </select>
      <button type="submit">Update Status</button>
    </form>
  );
};

export default AdminOrderStatus;