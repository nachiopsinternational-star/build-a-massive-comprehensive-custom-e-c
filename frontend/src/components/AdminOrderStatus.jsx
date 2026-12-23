import React, { useState } from 'react';

const AdminOrderStatus = ({ order, onStatusChange }) => {
  const [status, setStatus] = useState(order.status);

  const handleChange = (e) => {
    setStatus(e.target.value);
    onStatusChange(order.id, e.target.value);
  };

  return (
    <div className="admin-order-status">
      <p>Order ID: {order.id}</p>
      <p>Customer: {order.customerName}</p>
      <p>Total: ${order.total}</p>
      <select value={status} onChange={handleChange}>
        <option value="pending">Pending</option>
        <option value="processing">Processing</option>
        <option value="shipped">Shipped</option>
        <option value="delivered">Delivered</option>
      </select>
    </div>
  );
};

export default AdminOrderStatus;