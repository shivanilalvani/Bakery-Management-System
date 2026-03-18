import React, { useState, useEffect } from "react";
import axios from "axios";
import { getToken } from "../../utils/auth";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(saved);
  }, []);

  const saveCart = (items) => {
    setCartItems(items);
    localStorage.setItem("cart", JSON.stringify(items));
  };

  const removeItem = (id) => {
    saveCart(cartItems.filter((i) => i._id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    saveCart(
      cartItems.map((i) => (i._id === id ? { ...i, quantity } : i))
    );
  };

  const placeOrder = async () => {
    if (cartItems.length === 0) {
      setError("Cart is empty");
      return;
    }
    const itemsForOrder = cartItems.map(({ _id, quantity }) => ({
      product: _id,
      quantity,
    }));
    const totalPrice = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    try {
      await axios.post(
        "https://bakery-management-system-mq4i.onrender.com/api/orders",
        { items: itemsForOrder, totalPrice },
        { headers: { "x-auth-token": getToken() } }
      );
      setMessage("Order placed!");
      setError("");
      saveCart([]);
    } catch {
      setError("Failed to place order");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow max-w-lg mx-auto">
      <h2 className="text-2xl mb-4">Shopping Cart</h2>
      {error && <p className="text-red-600">{error}</p>}
      {message && <p className="text-green-600">{message}</p>}
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <table className="w-full border-collapse mb-6">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Product</th>
              <th className="border px-4 py-2">Quantity</th>
              <th className="border px-4 py-2">Price</th>
              <th className="border px-4 py-2">Total</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item._id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{item.name}</td>
                <td className="border px-4 py-2">
                  <input
                    type="number"
                    value={item.quantity}
                    min="1"
                    onChange={(e) =>
                      updateQuantity(item._id, parseInt(e.target.value))
                    }
                    className="w-16 p-1 border rounded"
                  />
                </td>
                <td className="border px-4 py-2">${item.price.toFixed(2)}</td>
                <td className="border px-4 py-2">
                  ${(item.price * item.quantity).toFixed(2)}
                </td>
                <td className="border px-4 py-2">
                  <button
                    onClick={() => removeItem(item._id)}
                    className="text-red-600 underline"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <button
        onClick={placeOrder}
        className="bg-blue-600 text-white py-2 px-6 rounded"
      >
        Place Order
      </button>
    </div>
  );
};

export default Cart;
