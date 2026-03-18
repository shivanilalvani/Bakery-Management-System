import React, { useEffect, useState } from "react";
import axios from "axios";
import { getToken } from "../../utils/auth";

const CustomerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    try {
      const res = await axios.get("https://bakery-management-system-mq4i.onrender.com/api/orders/my", {
        headers: { "x-auth-token": getToken() },
      });
      setOrders(res.data);
    } catch {
      setError("Failed to load orders");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-2xl mb-4">My Orders</h2>
      {error && <p className="text-red-600">{error}</p>}
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">Order ID</th>
            <th className="border px-4 py-2">Items</th>
            <th className="border px-4 py-2">Total Price</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center p-4">
                No orders found
              </td>
            </tr>
          )}
          {orders.map((order) => (
            <tr key={order._id} className="hover:bg-gray-50">
              <td className="border px-4 py-2">{order._id}</td>
              <td className="border px-4 py-2">
                {order.items
                  .map((item) => `${item.product?.name || 'Unknown Product'} x ${item.quantity}`)
                  .join(", ")}
              </td>
              <td className="border px-4 py-2">${order.totalPrice.toFixed(2)}</td>
              <td className="border px-4 py-2">{order.status}</td>
              <td className="border px-4 py-2">
                {new Date(order.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerOrders;
