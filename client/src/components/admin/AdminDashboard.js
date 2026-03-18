import React, { useEffect, useState } from "react";
import axios from "axios";
import { getToken, removeToken } from "../../utils/auth";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await axios.get(
          "https://bakery-management-system-mq4i.onrender.com/api/admin/dashboard/metrics",
          {
            headers: { "x-auth-token": getToken() },
          }
        );
        setMetrics(res.data);
      } catch {
        removeToken();
        navigate("/login");
      }
    };
    fetchMetrics();
  }, [navigate]);

  const logout = () => {
    removeToken();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-900 text-white p-6">
        <h2 className="text-xl mb-6">Admin Dashboard</h2>
        <nav className="flex flex-col space-y-3">
          <button
            onClick={() => navigate("/admin/products")}
            className="hover:underline"
          >
            Products
          </button>
          <button
            onClick={() => navigate("/admin/orders")}
            className="hover:underline"
          >
            Orders
          </button>
          <button
            onClick={() => navigate("/admin/users")}
            className="hover:underline"
          >
            Users
          </button>
          <button
            onClick={() => navigate("/admin/profile")}
            className="hover:underline"
          >
            Profile
          </button>
          <button
            onClick={logout}
            className="text-red-500 hover:underline mt-4"
          >
            Logout
          </button>
        </nav>
      </aside>
      <main className="flex-1 p-6 bg-gray-100">
        <h1 className="text-3xl mb-6">Dashboard Metrics</h1>
        {!metrics ? (
          <p>Loading...</p>
        ) : (
          <div className="grid gap-4 grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold">Total Products</h3>
              <p className="text-2xl">{metrics.totalProducts}</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold">Total Stock</h3>
              <p className="text-2xl">{metrics.totalStock}</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold">Orders Today</h3>
              <p className="text-2xl">{metrics.ordersToday}</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold">Revenue Today</h3>
              <p className="text-2xl">${metrics.revenueToday.toFixed(2)}</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold">Out of Stock</h3>
              <p className="text-2xl">{metrics.outOfStock}</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold">Highest Sold Product</h3>
              <p>
                {metrics.highestSold?.name} ({metrics.highestSold?.sold})
              </p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold">Low Stock Products</h3>
              <ul>
                {metrics.lowStock.map((p) => (
                  <li key={p._id}>
                    {p.name} - {p.stock}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
