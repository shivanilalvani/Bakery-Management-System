import React from "react";
import { useNavigate } from "react-router-dom";
import { removeToken } from "../../utils/auth";

const CustomerDashboard = () => {
  const navigate = useNavigate();

  const logout = () => {
    removeToken();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-blue-800 text-white p-6">
        <h2 className="text-xl mb-6">Customer Dashboard</h2>
        <nav className="flex flex-col space-y-3">
          <button
            onClick={() => navigate("/customer/products")}
            className="hover:underline"
          >
            Products
          </button>
          <button
            onClick={() => navigate("/customer/orders")}
            className="hover:underline"
          >
            Orders
          </button>
          <button
            onClick={() => navigate("/customer/cart")}
            className="hover:underline"
          >
            View Cart
          </button>
          <button
            onClick={() => navigate("/customer/profile")}
            className="hover:underline"
          >
            Profile
          </button>
          <button onClick={logout} className="text-red-500 hover:underline mt-4">
            Logout
          </button>
        </nav>
      </aside>
      <main className="flex-1 bg-gray-100 p-6">
        <h1 className="text-3xl mb-6">Welcome to Your Dashboard</h1>
        <p>Use the sidebar to navigate through your options.</p>
      </main>
    </div>
  );
};

export default CustomerDashboard;
