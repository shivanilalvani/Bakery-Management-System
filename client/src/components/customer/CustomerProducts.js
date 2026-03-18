import React, { useEffect, useState } from "react";
import axios from "axios";
import { getToken } from "../../utils/auth";

const CustomerProducts = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await axios.get("https://bakery-management-system-mq4i.onrender.com/api/products", {
        headers: { "x-auth-token": getToken() },
      });
      setProducts(res.data);
    } catch {
      setError("Failed to load products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addToCart = (product) => {
    const saved = JSON.parse(localStorage.getItem("cart") || "[]");
    const exist = saved.find((i) => i._id === product._id);
    if (exist) {
      exist.quantity += 1;
    } else {
      saved.push({ ...product, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(saved));
    alert("Added to cart");
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-2xl mb-4">Available Products</h2>
      {error && <p className="text-red-600">{error}</p>}
      <ul>
        {products.map((p) => (
          <li
            key={p._id}
            className="mb-4 border p-4 rounded flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold text-lg">{p.name}</h3>
              <p>{p.description}</p>
              <p>
                <b>Category:</b> {p.category}
              </p>
              <p>
                <b>Price:</b> ${p.price.toFixed(2)}
              </p>
              <p>
                <b>Stock:</b> {p.stock}
              </p>
            </div>
            <button
              onClick={() => addToCart(p)}
              className="bg-green-500 text-white px-4 py-1 rounded"
              disabled={p.stock <= 0}
              title={p.stock <= 0 ? "Out of stock" : "Add to Cart"}
            >
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CustomerProducts;
