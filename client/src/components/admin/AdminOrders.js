import React, { useEffect, useState } from "react";
import axios from "axios";
import { getToken } from "../../utils/auth";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    try {
      const res = await axios.get("https://bakery-management-system-mq4i.onrender.com/api/orders", {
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

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `https://bakery-management-system-mq4i.onrender.com/api/orders/${id}`,
        { status },
        { headers: { "x-auth-token": getToken() } }
      );
      fetchOrders();
    } catch {
      setError("Failed to update status");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-2xl mb-4">Orders</h2>
      {error && <p className="text-red-600 mb-4">{error}</p>}

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">Order ID</th>
            <th className="border px-4 py-2">User</th>
            <th className="border px-4 py-2">Items</th>
            <th className="border px-4 py-2">Total Price</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center p-4">
                No orders
              </td>
            </tr>
          )}
          {orders.map((order) => (
            <tr key={order._id} className="hover:bg-gray-50">
              <td className="border px-4 py-2">{order._id}</td>
              <td className="border px-4 py-2">{order.user?.name || "N/A"}</td>
              <td className="border px-4 py-2">
                {order.items.map((i) => (
                  <div key={i._id || i.product?._id || Math.random()}>
                    {i.product?.name || 'Unknown Product'} x {i.quantity}
                  </div>
                ))}
              </td>
              <td className="border px-4 py-2">${order.totalPrice.toFixed(2)}</td>
              <td className="border px-4 py-2">{order.status}</td>
              <td className="border px-4 py-2 space-x-2">
                {["Pending", "Confirmed", "Delivered", "Cancelled"].map((status) => (
                  <button
                    key={status}
                    onClick={() => updateStatus(order._id, status)}
                    className="text-blue-600 underline"
                  >
                    {status}
                  </button>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminOrders;
