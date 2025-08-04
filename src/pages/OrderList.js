import React, { useEffect, useState } from 'react';
import axios from '../axios';

export default function OrderList({ user }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const token = localStorage.getItem('token');

    axios
      .get('http://localhost:8000/api/my-orders', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setOrders(res.data || []))
      .catch((err) => {
        console.error('Failed to fetch user orders:', err);
        setOrders([]);
      })
      .finally(() => setLoading(false));
  }, [user]);

  if (loading)
    return (
      <p className="text-gray-400 px-6 py-8 text-center">Loading your orders...</p>
    );
  if (orders.length === 0)
    return (
      <p className="text-gray-400 px-6 py-8 text-center">You have no orders yet.</p>
    );

  return (
    <section className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-semibold mb-8 text-white border-b border-gray-700 pb-2">
        My Orders
      </h2>

      {orders.map((order) => (
        <div
          key={order.id}
          className="bg-[#222] p-6 rounded-xl mb-6 shadow-md flex flex-col gap-3"
        >
          <div className="font-semibold text-lg">
            Order #{order.id} - Status:{' '}
            <span className="capitalize">{order.status}</span> - Total:{' '}
            <span className="text-green-400">${order.total_price}</span>
          </div>

          <div className="text-sm text-gray-400">
            Placed on: {new Date(order.created_at).toLocaleString()}
          </div>

          <div>
            <strong className="text-gray-200">Items:</strong>
            <ul className="list-disc pl-5 mt-2 text-gray-300">
              {order.order_items?.length > 0 ? (
                order.order_items.map((item) => (
                  <li key={item.id}>
                    {item.car?.make || 'Unknown'} {item.car?.model || ''} – $
                    {item.price}
                  </li>
                ))
              ) : (
                <li>No items</li>
              )}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
}
