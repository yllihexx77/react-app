import React, { useEffect, useState } from 'react';
import axios from '../axios';

export default function OrdersSection() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = () => {
    setLoading(true);
    const token = localStorage.getItem('token');

    axios
      .get('http://localhost:8000/api/orders', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setOrders(res.data || []))
      .catch((err) => {
        console.error('Failed to fetch orders:', err);
        setOrders([]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this order?')) return;
    const token = localStorage.getItem('token');

    axios
      .delete(`http://localhost:8000/api/orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        setOrders((prev) => prev.filter((order) => order.id !== id));
      })
      .catch(() => alert('Failed to delete order'));
  };

  return (
    <section className="mb-20 max-w-4xl mx-auto px-4">
      <h3 className="text-2xl font-semibold mb-8 border-b border-gray-700 pb-2">
        Orders List
      </h3>

      {loading && <p className="text-gray-400">Loading orders...</p>}

      {!loading && orders.length === 0 && (
        <p className="text-gray-400 italic">No orders found.</p>
      )}

      {orders.map((order) => (
        <div
          key={order.id}
          className="bg-[#222] p-6 rounded-xl mb-6 shadow-md flex flex-col gap-3"
        >
          <div className="font-semibold text-lg">
            Order #{order.id} - Status: <span className="capitalize">{order.status}</span> - Total: <span className="text-green-400">€{order.total_price}</span>
          </div>

          <div className="text-sm text-gray-300">
            {order.user
              ? `User: ${order.user.name} (${order.user.email})`
              : `Guest: ${order.guest_name} (${order.guest_email})`}
          </div>

          <div className="text-xs text-gray-500">
            Created at: {new Date(order.created_at).toLocaleString()}
          </div>

          <div>
            <strong className="text-gray-200">Items:</strong>
            <ul className="list-disc list-inside mt-1 text-gray-300">
              {order.order_items && order.order_items.length > 0 ? (
                order.order_items.map((item) => (
                  <li key={item.id}>
                    {item.car?.make} {item.car?.model} - Price: €{item.price}
                  </li>
                ))
              ) : (
                <li>No items</li>
              )}
            </ul>
          </div>

          <button
            onClick={() => handleDelete(order.id)}
            className="self-start bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
          >
            Delete
          </button>
        </div>
      ))}
    </section>
  );
}
